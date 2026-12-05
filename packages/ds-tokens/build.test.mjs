// pnpm --filter @karinmelissa/ds-tokens test   (after the build: reads its output)
//
// The build must emit the four KM styles, each with every role of roles.js (light-dark()
// for the colours), the shape layer, the text styles, the spacing and the accent stripe; km.css holds
// the four with Terminal as the :root default. The nearest data-style / data-mode wins
// is checked in a real browser by the "Tokens/KM styles" story.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  STYLES,
  ROLES,
  resolveRoles,
  styleRoles,
  stateColours,
  contrast,
  mixOklch,
  SPACE,
} from "./roles.js";

const here = path.dirname(fileURLToPath(import.meta.url));
const read = (f) => fs.readFileSync(path.join(here, f), "utf8");
const SHAPE = [
  "radius-control",
  "radius-container",
  "border-width",
  "icon-stroke",
  "motion-easing",
];

/** Declarations of the block that starts with `selector {`. */
function block(css, selector) {
  const start = css.indexOf(`${selector} {`);
  assert.notEqual(start, -1, `no "${selector}" block`);
  const body = css.slice(start, css.indexOf("\n}", start));
  return Object.fromEntries([...body.matchAll(/(--[\w-]+):\s*([^;]+);/g)].map((m) => [m[1], m[2]]));
}

for (const style of STYLES)
  test(`${style}.css: every role, the shape, the text styles and the stripe`, () => {
    const css = read(`build/css/${style}/${style}.css`);
    const vars = block(css, `:root,\n[data-style="${style}"]`);
    for (const role of ROLES) assert.ok(vars[`--ds-color-${role}`], `${style}: --ds-color-${role}`);
    for (const s of SHAPE) assert.ok(vars[`--ds-${s}`], `${style}: --ds-${s}`);
    assert.equal(vars["--ds-type-heading-1-weight"], "var(--ds-font-display-weight)");
    assert.equal(vars["--ds-type-caption-size"], "var(--ds-globals-font-size-13)");
    assert.equal(vars["--ds-type-field-label-weight"], "var(--ds-globals-font-weight-medium-500)");
    for (const [n, step] of Object.entries(SPACE))
      assert.equal(vars[`--ds-space-${n}`], `var(--ds-globals-spacing-${step})`, `--ds-space-${n}`);
    assert.match(
      vars["--ds-stripe-signature"],
      /^linear-gradient\(90deg, var\(--ds-color-accent-1\) 0 33\.333%/,
    );
    // the colours are final values: hex, rgba() for the scrim, or light-dark() of those
    for (const role of ROLES)
      assert.match(
        vars[`--ds-color-${role}`],
        /^(#[0-9A-F]{6}|rgba\([^)]*\)|light-dark\((#[0-9A-F]{6}|rgba\([^)]*\)), (#[0-9A-F]{6}|rgba\([^)]*\))\))$/i,
        `${style}: --ds-color-${role}`,
      );
  });

test("km.css: the four styles, Terminal first and on :root, mode by color-scheme", () => {
  const css = read("build/css/km/km.css");
  block(css, ':root,\n[data-style="terminal"]');
  for (const style of STYLES.slice(1)) block(css, `[data-style="${style}"]`);
  const order = STYLES.map((s) => css.indexOf(`[data-style="${s}"]`));
  assert.deepEqual(
    [...order].sort((x, y) => x - y),
    order,
    "Terminal first, then the others",
  );
  assert.match(css, /\[data-mode="dark"\] \{\n {2}color-scheme: dark;/);
  assert.match(css, /\[data-mode="light"\] \{\n {2}color-scheme: light;/);
  assert.equal(
    (css.match(/--ds-stripe-signature:/g) ?? []).length,
    4,
    "stripe in every style block",
  );
});

test("exact KM values", () => {
  assert.equal(styleRoles("terminal", "light")["accent-1"], "#B5652B");
  assert.equal(styleRoles("groovy", "light").surface, "#F4EBDD");
  assert.equal(styleRoles("tech", "light").action, "#15171A");
  assert.equal(styleRoles("andalusian", "dark").surface, "#1A2030");
  assert.equal(styleRoles("terminal", "light").error, "#9C3B26");
  assert.equal(styleRoles("terminal", "light")["error-subtle"], "#F6E3DC");
});

test("the 1.x brand scale, gradients, elevation and runtime mixing are gone", () => {
  for (const f of [...STYLES.map((s) => `build/css/${s}/${s}.css`), "build/css/km/km.css"]) {
    const css = read(f);
    for (const gone of [
      "--ds-primary-color-",
      "--ds-gradient-",
      "--ds-globals-gradient-",
      "--ds-globals-elevation-",
      "color-mix(",
    ])
      assert.ok(!css.includes(gone), `${f} still has ${gone}`);
  }
});

test("state roles: one direction for hover and active, text stays AA", () => {
  for (const style of STYLES)
    for (const mode of ["light", "dark"]) {
      const r = styleRoles(style, mode);
      for (const role of [
        "action",
        "cta-1",
        "cta-2",
        "cta-3",
        "success",
        "error",
        "warning",
        "info",
      ]) {
        const on = r[`on-${role}`];
        assert.ok(contrast(on, r[`${role}-hover`]) >= 4.5, `${style} ${mode} ${role}-hover`);
        assert.ok(contrast(on, r[`${role}-active`]) >= 4.5, `${style} ${mode} ${role}-active`);
        const [l0, l1, l2] = [r[role], r[`${role}-hover`], r[`${role}-active`]].map((c) =>
          contrast(c, "#000000"),
        );
        assert.ok(
          (l1 - l0) * (l2 - l1) > 0,
          `${style} ${mode} ${role}: hover and active move the same way`,
        );
      }
    }
});

test("mixing toward a near-neutral ink keeps the base hue", () => {
  // KM's ochre toward its dark ink: no drift to pink (was #CF894C with hue mixing)
  assert.equal(stateColours("#D9A441", "#1D1E22")[0], "#C0923E");
  assert.equal(mixOklch("#E2B45A", "#1A2030", 0.12), "#C9A050");
});

test("a state value set in the style JSON wins over the computed one", () => {
  const { colors } = JSON.parse(read("tokens/themes/terminal/primitives.json"));
  const { roles } = JSON.parse(read("tokens/themes/terminal/light.json"));
  const r = resolveRoles(colors, { ...roles, "action-hover": "#123456" });
  assert.equal(r["action-hover"], "#123456");
  assert.notEqual(r["action-active"], "#123456");
});

test("an unknown primitive or role fails the build", () => {
  assert.throws(() => resolveRoles({}, { surface: "{nope}" }), /unknown primitive \{nope\}/);
});
