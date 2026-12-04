// Usage: node scripts/prune-exports.cjs [--dry]   (run after the build)
//
// `@atomico/exports` adds package.json export entries but never removes stale
// ones. This script removes export/typesVersions entries whose targets do not
// exist (checked case-sensitively, as on Linux), drops test/spec entries and a
// stale "module" field, and ensures a "files" whitelist. It also adds the `./jsx`
// export (React JSX types written by scripts/generate-jsx-types.mjs). Run last by
// `build-all`.
const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");
const dry = process.argv.includes("--dry");

function existsExact(pkgDir, rel) {
  const parts = path.posix.normalize(rel.replace(/^\.\//, "")).split("/");
  let cur = pkgDir;
  for (const p of parts) {
    if (!fs.existsSync(cur) || !fs.statSync(cur).isDirectory()) return false;
    if (!fs.readdirSync(cur).includes(p)) return false;
    cur = path.join(cur, p);
  }
  return fs.existsSync(cur);
}
const isTest = (s) => /\.(spec|test)(\.d)?(\.[cm]?[jt]sx?)?$|\.(spec|test)$/.test(s);

const dirs = ["atoms", "molecules"].flatMap((g) =>
  fs.readdirSync(path.join(root, "packages", g)).map((d) => path.join(root, "packages", g, d)),
);

for (const dir of dirs) {
  const file = path.join(dir, "package.json");
  const original = fs.readFileSync(file, "utf8");
  const pkg = JSON.parse(original);
  const log = [];

  if (pkg.module && !existsExact(dir, pkg.module)) {
    log.push(`module ${pkg.module}`);
    delete pkg.module;
  }
  if (pkg.types && !existsExact(dir, pkg.types)) log.push(`WARN types missing ${pkg.types}`);

  for (const [key, val] of Object.entries(pkg.exports || {})) {
    const targets = typeof val === "string" ? [val] : Object.values(val);
    const missing = targets.filter((t) => !existsExact(dir, t));
    if (isTest(key) || missing.length === targets.length) {
      log.push(`export ${key}`);
      delete pkg.exports[key];
    } else if (missing.length && typeof val === "object") {
      for (const [cond, t] of Object.entries(val))
        if (missing.includes(t)) {
          log.push(`export ${key}.${cond}`);
          delete val[cond];
        }
    }
  }

  const tv = pkg.typesVersions && pkg.typesVersions["*"];
  if (tv)
    for (const [key, arr] of Object.entries(tv)) {
      const keep = arr.filter((t) => existsExact(dir, t));
      if (isTest(key) || keep.length === 0) {
        log.push(`typesVersions ${key}`);
        delete tv[key];
      } else tv[key] = keep;
    }

  if (!pkg.files) {
    pkg.files = ["lib", "types", "custom-elements.json"];
    log.push("+files");
  }

  // 2.0 ships no framework wrappers: drop wrapper peers a `--wrappers` build left behind
  for (const peer of ["@atomico/react", "@atomico/vue"]) {
    if (pkg.peerDependencies?.[peer]) {
      log.push(`peer ${peer}`);
      delete pkg.peerDependencies[peer];
    }
    if (pkg.peerDependenciesMeta?.[peer]) delete pkg.peerDependenciesMeta[peer];
  }
  for (const field of ["peerDependencies", "peerDependenciesMeta"]) {
    if (pkg[field] && Object.keys(pkg[field]).length === 0) delete pkg[field];
  }

  if (existsExact(dir, "types/jsx.d.ts")) {
    pkg.exports = { ...pkg.exports, "./jsx": { types: "./types/jsx.d.ts" } };
    if (tv) tv.jsx = ["types/jsx.d.ts"];
  }
  if (existsExact(dir, "custom-elements.json"))
    pkg.exports = { ...pkg.exports, "./custom-elements.json": "./custom-elements.json" };

  // 3.0 public surface: the element, its JSX types and its manifest. `@atomico/exports`
  // adds an entry per source file; internal files are not API (moving one is not a major).
  const PUBLIC = new Set([".", "./jsx", "./custom-elements.json"]);
  for (const key of Object.keys(pkg.exports || {}))
    if (!PUBLIC.has(key)) {
      log.push(`internal ${key}`);
      delete pkg.exports[key];
    }
  if (tv)
    for (const key of Object.keys(tv))
      if (key !== "jsx") {
        log.push(`internal typesVersions ${key}`);
        delete tv[key];
      }

  // `@atomico/exports` writes entries in build-completion order, which varies between
  // runs: sort them (".", then alphabetical, "./jsx" last) so the build is idempotent.
  const rank = (k) => (k === "." ? 0 : /^\.?\/?jsx$/.test(k) ? 2 : 1);
  const sorted = (obj) =>
    Object.fromEntries(
      Object.entries(obj).sort(([a], [b]) => rank(a) - rank(b) || a.localeCompare(b)),
    );
  if (pkg.exports) pkg.exports = sorted(pkg.exports);
  if (tv) pkg.typesVersions["*"] = sorted(tv);

  // Always write the canonical format: `@atomico/exports` rewrites package.json
  // with an extra blank line and no final newline, which left the tree dirty after
  // every build. CI runs `git diff --exit-code` after the build.
  const out = JSON.stringify(pkg, null, 2) + "\n";
  if (log.length) console.log(`prune-exports ${pkg.name}: ${log.join(", ")}`);
  if (!dry && out !== original) fs.writeFileSync(file, out);
}
