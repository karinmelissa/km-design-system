// Usage: node scripts/clean-build.mjs   (first step of build-all)
//
// Removes the build output of every component package before building again.
// tsc and `library` only add files, so a deleted source file kept its old
// lib/ and types/ output, and scripts/prune-exports.cjs then kept its export
// alive locally while CI, which builds from scratch, dropped it.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUTPUT = ["lib", "types", "wrapper", "custom-elements.json"];

let removed = 0;
for (const level of ["atoms", "molecules", "organisms"]) {
  const levelDir = path.join(root, "packages", level);
  if (!fs.existsSync(levelDir)) continue;
  for (const pkg of fs.readdirSync(levelDir)) {
    for (const out of OUTPUT) {
      const target = path.join(levelDir, pkg, out);
      if (!fs.existsSync(target)) continue;
      fs.rmSync(target, { recursive: true, force: true });
      removed++;
    }
  }
}
console.log(`clean-build: removed ${removed} build output entries`);
