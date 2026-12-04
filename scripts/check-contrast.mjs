// Usage: node scripts/check-contrast.mjs   (after build-all: reads public/themes/css)
//
// WCAG AA contrast of the semantic roles, for every theme and both modes. The roles
// are what components read (check-components.mjs forbids anything else), so a role
// pair that passes here cannot fail in a component that uses it as intended. axe in
// the story tests checks the rendered result on top of this.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

// DS_ROOT: run the check on another tree (the script tests use fixture copies)
const root =
  process.env.DS_ROOT ?? path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dir = path.join(root, "public/themes/css");
const FEEDBACK = ["success", "error", "warning", "info"];

// [foreground, background, minimum ratio]
const PAIRS = [
  ["text-primary", "surface", 4.5],
  ["text-primary", "surface-raised", 4.5],
  ["text-secondary", "surface", 4.5],
  ["text-secondary", "surface-raised", 4.5],
  ["action", "surface", 4.5],
  ["action-hover", "surface", 4.5],
  ["action", "action-subtle", 4.5],
  ["on-action", "action", 4.5],
  ["on-action", "action-hover", 4.5],
  ["on-action", "action-active", 4.5],
  ["border-control", "surface", 3],
  ["focus-ring", "surface", 3],
  ...FEEDBACK.flatMap((f) => [
    [f, "surface", 4.5],
    [f, `${f}-subtle`, 4.5],
    [`on-${f}`, f, 4.5],
    [`on-${f}`, `${f}-hover`, 4.5],
    [`on-${f}`, `${f}-active`, 4.5],
  ]),
];

// --- colour maths (sRGB) ---------------------------------------------------
const parse = (c) => {
  c = c.trim();
  let m = c.match(/^#([0-9a-f]{6})$/i);
  if (m) return [0, 2, 4].map((i) => parseInt(m[1].slice(i, i + 2), 16));
  m = c.match(/^rgb\(\s*([\d.]+)\s+([\d.]+)\s+([\d.]+)/);
  if (m) return m.slice(1, 4).map(Number);
  throw new Error(`unsupported colour "${c}"`);
};
const luminance = (rgb) => {
  const [r, g, b] = rgb
    .map((v) => v / 255)
    .map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => {
  const [x, y] = [luminance(a), luminance(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
};

// --- custom properties -------------------------------------------------------
// Declarations of a block whose selector matches `test`, outside @media rules.
function declarations(css, test) {
  const out = {};
  const flat = css.replace(/\/\*[\s\S]*?\*\//g, "").replace(/@media[^{]*\{([\s\S]*?\})\s*\}/g, "");
  for (const m of flat.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    if (!test(m[1].trim())) continue;
    for (const d of m[2].matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)) out[d[1]] = d[2].trim();
  }
  return out;
}

function resolver(vars) {
  const value = (expr, depth = 0) => {
    if (depth > 20) throw new Error(`cycle in ${expr}`);
    expr = expr.trim();
    const v = expr.match(/^var\((--[\w-]+)(?:\s*,\s*(.+))?\)$/);
    if (v) {
      if (vars[v[1]] !== undefined) return value(vars[v[1]], depth + 1);
      if (v[2] !== undefined) return value(v[2], depth + 1);
      throw new Error(`${v[1]} is not defined`);
    }
    const mix = expr.match(/^color-mix\(in srgb,\s*(.+)\)$/);
    if (mix) {
      const [a, b] = splitArgs(mix[1]);
      const [ca, pa] = colourStop(a, depth);
      const [cb, pb] = colourStop(b, depth);
      const wa = pa ?? (pb !== undefined ? 1 - pb : 0.5);
      return ca.map((x, i) => x * wa + cb[i] * (1 - wa));
    }
    return parse(expr);
  };
  const colourStop = (s, depth) => {
    const m = s.trim().match(/^(.*?)\s+([\d.]+)%$/);
    return m ? [value(m[1], depth + 1), Number(m[2]) / 100] : [value(s, depth + 1), undefined];
  };
  return (name) => value(`var(--ds-color-${name})`);
}

function splitArgs(s) {
  let depth = 0;
  for (let i = 0; i < s.length; i++) {
    if (s[i] === "(") depth++;
    else if (s[i] === ")") depth--;
    else if (s[i] === "," && depth === 0) return [s.slice(0, i), s.slice(i + 1)];
  }
  throw new Error(`cannot split "${s}"`);
}

// --- run -----------------------------------------------------------------------
const themes = fs
  .readdirSync(dir)
  .filter((f) => /^theme\d+\.css$/.test(f))
  .sort();
if (!themes.length) {
  console.error(`check-contrast: no themes in ${path.relative(root, dir)}: run pnpm run build-all`);
  process.exit(1);
}
const failures = [];
let checks = 0;
for (const file of themes) {
  const css = fs.readFileSync(path.join(dir, file), "utf8");
  const light = declarations(css, (s) => s === ":root");
  const dark = { ...light, ...declarations(css, (s) => s.includes('[data-mode="dark"]')) };
  for (const [mode, vars] of [
    ["light", light],
    ["dark", dark],
  ]) {
    const role = resolver(vars);
    for (const [fg, bg, min] of PAIRS) {
      checks++;
      const r = ratio(role(fg), role(bg));
      if (r < min)
        failures.push(
          `${file} ${mode}: --ds-color-${fg} on --ds-color-${bg} = ${r.toFixed(2)}:1 (needs ${min}:1)`,
        );
    }
  }
}
if (failures.length) {
  console.error(
    `check-contrast: ${failures.length} role pair(s) below WCAG AA\n${failures.map((f) => `  - ${f}`).join("\n")}`,
  );
  process.exit(1);
}
console.log(
  `check-contrast: ${checks} role pairs meet WCAG AA (${themes.length} themes x light/dark)`,
);
