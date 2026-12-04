// Usage: node scripts/prune-exports.cjs [--dry]   (run after the build)
//
// `@atomico/exports` adds package.json export entries but never removes stale
// ones. This script removes export/typesVersions entries whose targets do not
// exist (checked case-sensitively, as on Linux), drops test/spec entries and a
// stale "module" field, and ensures a "files" whitelist. Run by `build-all`.
//
// `@atomico/exports --wrappers` also resets the wrapper peer dependencies to "*" on
// every build; this script puts back the ranges kept in the pnpm catalog.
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
const WRAPPER_PEERS = ["@atomico/react", "@atomico/vue"];
const isTest = (s) => /\.(spec|test)(\.d)?(\.[cm]?[jt]sx?)?$|\.(spec|test)$/.test(s);

const dirs = ["atoms", "molecules"].flatMap((g) =>
  fs.readdirSync(path.join(root, "packages", g)).map((d) => path.join(root, "packages", g, d))
);

for (const dir of dirs) {
  const file = path.join(dir, "package.json");
  const original = fs.readFileSync(file, "utf8");
  const pkg = JSON.parse(original);
  const log = [];

  if (pkg.module && !existsExact(dir, pkg.module)) { log.push(`module ${pkg.module}`); delete pkg.module; }
  if (pkg.types && !existsExact(dir, pkg.types)) log.push(`WARN types missing ${pkg.types}`);

  for (const [key, val] of Object.entries(pkg.exports || {})) {
    const targets = typeof val === "string" ? [val] : Object.values(val);
    const missing = targets.filter((t) => !existsExact(dir, t));
    if (isTest(key) || missing.length === targets.length) {
      log.push(`export ${key}`); delete pkg.exports[key];
    } else if (missing.length && typeof val === "object") {
      for (const [cond, t] of Object.entries(val)) if (missing.includes(t)) { log.push(`export ${key}.${cond}`); delete val[cond]; }
    }
  }

  const tv = pkg.typesVersions && pkg.typesVersions["*"];
  if (tv) for (const [key, arr] of Object.entries(tv)) {
    const keep = arr.filter((t) => existsExact(dir, t));
    if (isTest(key) || keep.length === 0) { log.push(`typesVersions ${key}`); delete tv[key]; }
    else tv[key] = keep;
  }

  if (!pkg.files) { pkg.files = ["lib", "types", "wrapper"]; log.push("+files"); }

  for (const peer of WRAPPER_PEERS) {
    if (pkg.peerDependencies?.[peer] === "*") pkg.peerDependencies[peer] = "catalog:";
  }

  // Always write the canonical format: `@atomico/exports` rewrites package.json
  // with an extra blank line and no final newline, which left the tree dirty after
  // every build. CI runs `git diff --exit-code` after the build.
  const out = JSON.stringify(pkg, null, 2) + "\n";
  if (log.length) console.log(`prune-exports ${pkg.name}: ${log.join(", ")}`);
  if (!dry && out !== original) fs.writeFileSync(file, out);
}
