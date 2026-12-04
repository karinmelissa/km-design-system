// pnpm --filter @karinmelissa/ds-tokens test   (after the build: reads its output)
//
// The build must emit the four brand themes, each with every semantic role of roles.js in
// light (:root) and dark ([data-mode="dark"]), plus the standalone v2 layer.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const themes = path.resolve(here, "../../public/themes/css");
const read = (f) => fs.readFileSync(f, "utf8");

/** Role names (--ds-color-*) declared in the first block whose selector is `selector`. */
function rolesIn(css, selector) {
  const start = css.indexOf(`${selector} {`);
  assert.notEqual(start, -1, `no ${selector} block`);
  const body = css.slice(start, css.indexOf("}", start));
  return new Set([...body.matchAll(/(--ds-color-[a-z0-9-]+)\s*:/g)].map((m) => m[1]));
}

// roles.js is the single source of the roles; v2/semantic.css is generated from it
const roles = rolesIn(read(path.join(here, "v2/semantic.css")), ":root");

test("roles.js defines the semantic roles", () => {
  assert.ok(roles.size > 30, `only ${roles.size} roles`);
  for (const role of ["surface", "text-primary", "action", "error", "focus-ring", "scrim"])
    assert.ok(roles.has(`--ds-color-${role}`), `missing --ds-color-${role}`);
});

for (const n of [1, 2, 3, 4])
  test(`theme${n}.css has the palette and every role in light and dark`, () => {
    const file = path.join(themes, `theme${n}.css`);
    assert.ok(fs.existsSync(file), `${file} missing: run the build`);
    const css = read(file);
    assert.match(css, /--ds-primary-color-700\s*:/, "primary palette");
    // the light roles come after the palette's :root block, so take the block with roles
    const light = [...css.matchAll(/:root \{[^}]*\}/g)]
      .map((m) => rolesIn(m[0], ":root"))
      .find((set) => set.size > 0);
    const dark = rolesIn(css, '[data-mode="dark"]');
    for (const role of roles) {
      assert.ok(light?.has(role), `theme${n} light: ${role}`);
      assert.ok(dark.has(role), `theme${n} dark: ${role}`);
    }
  });
