// The semantic role layer: the ONE place where role names are defined. Values come from
// tokens/themes/<style>/{primitives,light,dark,shape}.json (the KM design system's exact
// hex values); this module groups the roles, derives the ones KM does not name, computes
// the hover/active state roles and renders one CSS block per style.
//
// Mode is resolved with light-dark() and color-scheme, not with mode selectors: a
// custom property holding light-dark(a, b) is resolved by the element that uses it,
// against that element's color-scheme. So the nearest data-mode wins, and the nearest
// data-style wins because each style block redeclares every token. Imported by build.js.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));

/** Terminal first: it is the :root default and a later style block must override it. */
export const STYLES = ["terminal", "groovy", "tech", "andalusian"];
export const MODES = ["light", "dark"];
export const FEEDBACK = ["success", "error", "warning", "info"];
/** Roles whose -hover and -active are computed, with the role their text sits in. */
const STATEFUL = ["action", "cta-1", "cta-2", "cta-3", ...FEEDBACK];
const HOVER = 0.12;
const ACTIVE = 0.2;
const AA = 4.5;

// --- role groups: the order and the comments of the generated CSS -----------------
const GROUPS = {
  Surfaces: [
    "surface",
    "surface-band",
    "surface-raised",
    "surface-sunken",
    "surface-disabled",
    "surface-inverse",
  ],
  Text: ["text-primary", "text-secondary", "text-disabled", "text-label", "text-inverse"],
  "Borders (border-control: field and checkbox boundaries, >= 3:1)": [
    "border",
    "border-strong",
    "border-control",
    "focus-ring",
  ],
  Action: ["action", "action-hover", "action-active", "action-subtle", "on-action"],
  "Accents (shapes only, never small text)": [
    "accent",
    "accent-1",
    "accent-2",
    "accent-3",
    "block",
  ],
  "Calls to action (at most one per view)": [1, 2, 3].flatMap((n) => [
    `cta-${n}`,
    `cta-${n}-hover`,
    `cta-${n}-active`,
    `on-cta-${n}`,
  ]),
  ...Object.fromEntries(
    FEEDBACK.map((f) => [
      `Feedback: ${f}`,
      [f, `${f}-hover`, `${f}-active`, `${f}-subtle`, `on-${f}`],
    ]),
  ),
  Code: ["code-string", "code-ok"],
  Overlay: ["scrim"],
};
/** Every role name (without --ds-color-), in output order. */
export const ROLES = Object.values(GROUPS).flat();

// --- colour maths: sRGB <-> OKLCH, WCAG contrast -------------------------------------
const hexToRgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
const rgbToHex = (rgb) =>
  "#" +
  rgb
    .map((v) =>
      Math.round(Math.min(1, Math.max(0, v)) * 255)
        .toString(16)
        .padStart(2, "0"),
    )
    .join("")
    .toUpperCase();
const toLinear = (v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
const fromLinear = (v) => (v <= 0.0031308 ? 12.92 * v : 1.055 * Math.abs(v) ** (1 / 2.4) - 0.055);

function toOklch(hex) {
  const [r, g, b] = hexToRgb(hex).map(toLinear);
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s;
  const A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const B = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  return [L, Math.hypot(A, B), (Math.atan2(B, A) * 180) / Math.PI];
}

function fromOklch([L, C, H]) {
  const a = C * Math.cos((H * Math.PI) / 180);
  const b = C * Math.sin((H * Math.PI) / 180);
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return rgbToHex(
    [
      4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
      -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
      -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
    ].map(fromLinear),
  );
}

/** `from` mixed `amount` (0–1) toward `to`, in OKLCH (shorter hue arc). */
export function mixOklch(from, to, amount) {
  const [l1, c1, h1] = toOklch(from);
  const [l2, c2, h2] = toOklch(to);
  // KM's inks and greys (chroma under 0.06: #1E1B2E, #16203A, #F3EFE7…) carry no hue
  // worth moving toward: mixing toward one keeps the base hue, or a mustard would drift to
  // pink on the way. From a near-neutral base toward a colour, take the colour's hue.
  const NEUTRAL = 0.06;
  let dh = c2 < NEUTRAL || c1 < NEUTRAL ? 0 : h2 - h1;
  if (dh > 180) dh -= 360;
  if (dh < -180) dh += 360;
  const ha = c1 < NEUTRAL && c2 >= NEUTRAL ? h2 : h1;
  return fromOklch([l1 + (l2 - l1) * amount, c1 + (c2 - c1) * amount, ha + dh * amount]);
}

export function luminance(hex) {
  const [r, g, b] = hexToRgb(hex).map(toLinear);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
export function contrast(a, b) {
  const [x, y] = [luminance(a), luminance(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
}

/**
 * Hover and active colours of `base` whose text is `on`: mixed 12 % and 20 % toward the
 * text colour, or, when either would drop the text below 4.5:1, both away from it (toward
 * black under light text, white under dark text). One direction for both states, so
 * pressing never reverses what hovering did.
 */
export function stateColours(base, on) {
  const toward = [HOVER, ACTIVE].map((a) => mixOklch(base, on, a));
  if (toward.every((c) => contrast(c, on) >= AA)) return toward;
  const away = luminance(on) > 0.18 ? "#000000" : "#FFFFFF";
  return [HOVER, ACTIVE].map((a) => mixOklch(base, away, a));
}

// --- sources -------------------------------------------------------------------------
const readJson = (style, file) =>
  JSON.parse(fs.readFileSync(path.join(here, "tokens/themes", style, file), "utf8"));

/** Role values of one style and mode, every role resolved to a final colour. */
export function styleRoles(style, mode) {
  const { colors } = readJson(style, "primitives.json");
  const { roles } = readJson(style, `${mode}.json`);
  return resolveRoles(colors, roles, `${style}/${mode}.json`);
}

/**
 * `raw` (role -> hex or {primitive}) completed: references resolved, the roles KM does not
 * name derived, the state roles computed. A value present in `raw` always wins.
 */
export function resolveRoles(colors, raw, where = "roles") {
  const ref = (v) => {
    const m = /^\{([\w-]+)\}$/.exec(v);
    if (!m) return v;
    if (!(m[1] in colors)) throw new Error(`${where}: unknown primitive ${v}`);
    return colors[m[1]];
  };
  const r = Object.fromEntries(Object.entries(raw).map(([k, v]) => [k, ref(v)]));
  // roles KM does not name, derived from the ones it does
  r["surface-inverse"] ??= r["text-primary"];
  r["text-inverse"] ??= r.surface;
  r["border-strong"] ??= r["border-control"];
  r["action-subtle"] ??= r["surface-band"];
  r.accent ??= r["accent-1"];
  for (const f of FEEDBACK) r[`on-${f}`] ??= r.surface;
  for (const role of STATEFUL) {
    const [hover, active] = stateColours(r[role], r[`on-${role}`]);
    r[`${role}-hover`] ??= hover;
    r[`${role}-active`] ??= active;
  }
  for (const role of ROLES)
    if (r[role] === undefined) throw new Error(`${where}: role ${role} has no value`);
  const extra = Object.keys(r).filter((k) => !ROLES.includes(k));
  if (extra.length) throw new Error(`${where}: unknown role(s) ${extra.join(", ")}`);
  return r;
}

export const styleShape = (style) => readJson(style, "shape.json").shape;

// --- named text styles (KM): size, line height, weight, tracking, family ----------------
const size = (px) => `var(--ds-globals-font-size-${px})`;
const SANS = "var(--ds-globals-font-family-primary)";
const MONO = "var(--ds-globals-font-family-mono)";
const DISPLAY = "var(--ds-font-display-weight)";
const REGULAR = "var(--ds-globals-font-weight-regular-400)";
const MEDIUM = "var(--ds-globals-font-weight-medium-500)";
export const TYPE_STYLES = {
  display: [size(84), "1.02", DISPLAY, "var(--ds-tracking-display)", SANS],
  "heading-1": [size(56), "1.05", DISPLAY, "-0.03em", SANS],
  "heading-2": [size(44), "1.1", DISPLAY, "-0.02em", SANS],
  "heading-3": [size(26), "1.2", DISPLAY, "0", SANS],
  lead: [size(20), "1.55", REGULAR, "0", SANS],
  body: [size(16), "1.5", REGULAR, "0", SANS],
  button: [size(17), "1.2", MEDIUM, "0", SANS],
  label: [size(13), "1.4", REGULAR, "var(--ds-tracking-label)", MONO],
  nav: [size(14), "1.4", REGULAR, "0.04em", MONO],
  code: [size(14), "1.9", REGULAR, "0", MONO],
  // form fields (KM TextField): label above the box and help text below
  "field-label": [size(14), "1.4", MEDIUM, "0", SANS],
  caption: [size(13), "1.4", REGULAR, "0", SANS],
};

// --- spacing (KM space-N, N x 4px): components read these, never the global steps -------
export const SPACE = {
  1: "50",
  2: "100",
  3: "150",
  4: "200",
  6: "300",
  8: "400",
  12: "600",
  18: "900",
  22: "1100",
};

const STRIPE =
  "linear-gradient(90deg, var(--ds-color-accent-1) 0 33.333%, " +
  "var(--ds-color-accent-2) 33.333% 66.667%, var(--ds-color-accent-3) 66.667% 100%)";

// --- rendering -----------------------------------------------------------------------
const lightDark = (l, d) => (l.toUpperCase() === d.toUpperCase() ? l : `light-dark(${l}, ${d})`);

function section(title, entries) {
  const width = Math.max(...entries.map(([k]) => k.length)) + 2;
  return [`  /* ${title} */`, ...entries.map(([k, v]) => `  ${`${k}:`.padEnd(width)} ${v};`), ""];
}

/** The CSS block of one style. `root`: also on :root (the file's default style). */
export function renderStyle(style, { root }) {
  const light = styleRoles(style, "light");
  const dark = styleRoles(style, "dark");
  const selector = root ? `:root,\n[data-style="${style}"]` : `[data-style="${style}"]`;
  const lines = [`${selector} {`];
  for (const [title, roles] of Object.entries(GROUPS))
    lines.push(
      ...section(
        title,
        roles.map((r) => [`--ds-color-${r}`, lightDark(light[r], dark[r])]),
      ),
    );
  lines.push(
    ...section(
      "Shape (the same in light and dark)",
      Object.entries(styleShape(style)).map(([k, v]) => [`--ds-${k}`, v]),
    ),
    ...section(
      "Text styles (declared per style: they read the style's display weight and tracking)",
      Object.entries(TYPE_STYLES).flatMap(([name, [s, lh, w, t, f]]) => [
        [`--ds-type-${name}-size`, s],
        [`--ds-type-${name}-line-height`, lh],
        [`--ds-type-${name}-weight`, w],
        [`--ds-type-${name}-tracking`, t],
        [`--ds-type-${name}-family`, f],
      ]),
    ),
    ...section(
      "Spacing (KM space-N = N x 4px)",
      Object.entries(SPACE).map(([n, step]) => [
        `--ds-space-${n}`,
        `var(--ds-globals-spacing-${step})`,
      ]),
    ),
    ...section("Accent stripe: three equal hard-stop segments, never a smooth gradient", [
      ["--ds-stripe-signature", STRIPE],
    ]),
  );
  lines.pop();
  lines.push("}");
  return lines.join("\n");
}

/** Mode selection: no attribute follows the OS; data-mode forces a mode on its subtree. */
export const MODE_RULES = `:root {
  color-scheme: light dark;
}
[data-mode="light"] {
  color-scheme: light;
}
[data-mode="dark"] {
  color-scheme: dark;
}`;

/** SCSS variables of one style: light values only (SCSS cannot switch at runtime). */
export function renderScss(style) {
  const light = styleRoles(style, "light");
  return [
    `// KM ${style}, light values. Static: use the CSS file for dark mode and style switching.`,
    ...ROLES.map((r) => `$ds-color-${r}: ${light[r]};`),
    ...Object.entries(styleShape(style)).map(([k, v]) => `$ds-${k}: ${v};`),
  ].join("\n");
}
