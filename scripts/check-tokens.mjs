// Usage: node scripts/check-tokens.mjs   (after build-all: reads the generated themes)
//
// Every custom property a component reads with var(--name) must exist: either a
// design token (generated themes, v2 layer, typography, layout) or a property the
// package itself declares (component tokens such as --ds-button--color). A usage
// with a fallback, var(--name, value), is an intentional override hook and is
// allowed. A misspelt or removed token otherwise resolves to nothing in the
// browser, silently, which is how --ds-globals-font-weight-regular-40 shipped.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

// DS_ROOT: run the check on another tree (the script tests use fixture copies)
const root =
  process.env.DS_ROOT ?? path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const LEVELS = ["atoms", "molecules", "organisms"];
const DECL = /(--[a-z0-9-]+)\s*:/gi;
const USE = /var\(\s*(--[a-z0-9-]+)\s*(,)?/gi;

const files = (dir, ext) =>
  fs.existsSync(dir)
    ? fs
        .readdirSync(dir, { recursive: true })
        .map((f) => path.join(dir, String(f)))
        .filter((f) => ext.test(f) && fs.statSync(f).isFile())
    : [];
const declared = (text) => new Set([...text.matchAll(DECL)].map((m) => m[1]));

const tokenFiles = [
  ...files(path.join(root, "public/themes/css"), /\.css$/),
  ...files(path.join(root, "packages/ds-tokens/v2"), /\.css$/),
  ...files(path.join(root, "packages/ds-tokens/typography"), /\.css$/),
  ...files(path.join(root, "packages/ds-tokens/layout"), /\.css$/),
];
if (!tokenFiles.some((f) => f.includes(`themes${path.sep}css${path.sep}theme`))) {
  console.error(
    "check-tokens: no generated themes in public/themes/css: run pnpm run build-all first",
  );
  process.exit(1);
}
const tokens = declared(tokenFiles.map((f) => fs.readFileSync(f, "utf8")).join("\n"));

const problems = [];
for (const level of LEVELS) {
  const levelDir = path.join(root, "packages", level);
  if (!fs.existsSync(levelDir)) continue;
  for (const pkg of fs.readdirSync(levelDir)) {
    const src = files(path.join(levelDir, pkg, "src"), /\.tsx?$/).filter(
      (f) => !/\.(spec|test)\.tsx?$/.test(f),
    );
    const texts = src.map((f) => [f, fs.readFileSync(f, "utf8")]);
    const own = declared(texts.map(([, t]) => t).join("\n"));
    for (const [file, text] of texts) {
      for (const m of text.matchAll(USE)) {
        const [, name, fallback] = m;
        // names built at runtime (`--ds-globals-color-${type}`) cannot be checked statically
        if (fallback || name.endsWith("-") || text[m.index + m[0].length] === "$") continue;
        if (tokens.has(name) || own.has(name)) continue;
        const line = text.slice(0, m.index).split("\n").length;
        problems.push(`${path.relative(root, file).replaceAll("\\", "/")}:${line} ${name}`);
      }
    }
  }
}

if (problems.length) {
  console.error(
    `check-tokens: ${problems.length} custom propert${problems.length === 1 ? "y is" : "ies are"} used but never defined\n` +
      problems.map((p) => `  - ${p}`).join("\n") +
      "\nUse an existing token, declare it in the package, or give var() a fallback.",
  );
  process.exit(1);
}
console.log(
  `check-tokens: every custom property used by the components is defined (${tokens.size} tokens)`,
);
