// pnpm run test:scripts (after build-all: the fixtures copy built manifests and themes)
//
// The check-*.mjs scripts guard the component contract in CI; these tests make sure they
// still catch what they are meant to. Each test copies a small part of the repository to a
// temporary folder, breaks one thing and runs the script on it through DS_ROOT.
import { after, test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const repo = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const fixtures = [];
after(() => fixtures.forEach((dir) => fs.rmSync(dir, { recursive: true, force: true })));

function fixture(paths) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "ds-check-"));
  fixtures.push(dir);
  for (const p of paths) {
    const from = path.join(repo, p);
    if (fs.existsSync(from)) fs.cpSync(from, path.join(dir, p), { recursive: true });
  }
  return dir;
}

function run(script, root) {
  const r = spawnSync(process.execPath, [path.join(repo, "scripts", script)], {
    env: { ...process.env, DS_ROOT: root },
    encoding: "utf8",
  });
  return { ok: r.status === 0, out: r.stdout + r.stderr };
}

const edit = (root, file, change) => {
  const f = path.join(root, file);
  fs.writeFileSync(f, change(fs.readFileSync(f, "utf8")));
};

// --- check-components ---------------------------------------------------------------
const CHIP = "packages/atoms/ds-chip";
function chipFixture() {
  return fixture([
    "package.json",
    `${CHIP}/package.json`,
    `${CHIP}/README.md`,
    `${CHIP}/custom-elements.json`,
    `${CHIP}/src`,
    "stories/atoms/chip/chip.stories.ts",
  ]);
}
const CHIP_TSX = `${CHIP}/src/components/Chip.tsx`;

test("check-components passes on a component that follows the contract", () => {
  const r = run("check-components.mjs", chipFixture());
  assert.ok(r.ok, r.out);
  assert.match(r.out, /1 packages follow the component contract/);
});

const contract = [
  [
    "an event outside ds-*",
    (s) =>
      s.replace(`useEvent<ChipClickDetail>("ds-click"`, `useEvent<ChipClickDetail>("ClickChip"`),
    /event "ClickChip" must be named ds-<verb>/,
  ],
  [
    "styles inside the component file",
    (s) => `${s}\nconst extra = css\`:host { display: block; }\`;\n`,
    /styles belong in src\/css/,
  ],
  [
    "visible text hard-coded in JSX",
    (s) => s.replace(`<slot className="ds-chip-slot-label"></slot>`, `<span>Quitar</span>`),
    /visible text "Quitar" in JSX/,
  ],
  [
    "a literal accessible name",
    (s) => s.replace(`aria-label={ariaLabel || undefined}`, `aria-label="Filtro"`),
    /literal aria-label="Filtro"/,
  ],
  [
    "an event detail without a type",
    (s) => s.replace(`useEvent<ChipClickDetail>("ds-click"`, `useEvent("ds-click"`),
    /ds-click carries a detail; declare its type/,
  ],
  [
    "props declared outside <Name>.type.ts",
    (s) =>
      s
        .replace(`import { ChipPropsType } from "./Chip.type";`, ``)
        .replace(`function ChipView`, `const ChipPropsType = {};\nfunction ChipView`),
    /props \(ChipPropsType\) must be imported from \.\/<Name>\.type/,
  ],
  [
    "an inline SVG icon",
    (s) =>
      s.replace(
        `<slot className="ds-chip-slot-label"></slot>`,
        `<svg viewBox="0 0 24 24"><path d="M4 12h16" /></svg>`,
      ),
    /inline SVG; render <ds-icon/,
  ],
  [
    "a fallback text after ||",
    (s) => s.replace(`aria-label={ariaLabel || undefined}`, `aria-label={ariaLabel || "Filtro"}`),
    /fallback text "Filtro" after \|\| or \?\?/,
  ],
  [
    "a view defined inside c()",
    (s) => s.replace(`c(ChipView, {`, `c((props: any) => ChipView(props), {`),
    /view defined inside c\(\)/,
  ],
];
for (const [what, change, message] of contract)
  test(`check-components fails on ${what}`, () => {
    const root = chipFixture();
    edit(root, CHIP_TSX, change);
    const r = run("check-components.mjs", root);
    assert.equal(r.ok, false);
    assert.match(r.out, message);
  });

test("check-components fails on 2.x token prefixes and unprefixed custom properties", () => {
  const root = chipFixture();
  edit(
    root,
    `${CHIP}/src/css/chip.style.ts`,
    (s) => `${s}\nexport const extra = \`:host { --chip-gap: 4px; --ds-chips-gap: 4px; }\`;\n`,
  );
  const r = run("check-components.mjs", root);
  assert.equal(r.ok, false);
  assert.match(r.out, /declares --chip-gap/);
  assert.match(r.out, /--ds-chips-gap uses the 2\.x token prefix/);
});

test("check-components fails on a global scale read and an undocumented public property", () => {
  const root = chipFixture();
  edit(
    root,
    `${CHIP}/src/css/chip.style.ts`,
    (s) =>
      `${s}\nexport const extra = \`:host { --ds-chip--zz: var(--ds-globals-spacing-100); }\`;\n`,
  );
  const r = run("check-components.mjs", root);
  assert.equal(r.ok, false);
  assert.match(r.out, /reads --ds-globals-spacing-100; use the shape tokens/);
  assert.match(r.out, /declares --ds-chip--zz without an @cssprop tag/);
});

test("check-components accepts private --_<name>-* helpers", () => {
  const root = chipFixture();
  edit(
    root,
    `${CHIP}/src/css/chip.style.ts`,
    (s) => `${s}\nexport const extra = \`:host { --_chip-zz: var(--ds-space-2, 0.5rem); }\`;\n`,
  );
  const r = run("check-components.mjs", root);
  assert.ok(r.ok, r.out);
});

test("check-components fails on a hard-coded colour", () => {
  const root = chipFixture();
  edit(
    root,
    `${CHIP}/src/css/chip.style.ts`,
    (s) => `${s}\nexport const extra = \`:host { --ds-chip--x: #ff0000; }\`;\n`,
  );
  const r = run("check-components.mjs", root);
  assert.equal(r.ok, false);
  assert.match(r.out, /literal colour #ff0000 outside a role fallback/);
});

test("check-components accepts stories of a second element of the package, not of another", () => {
  const root = chipFixture();
  // the package declares a second element (as ds-radio declares ds-radio-group)
  edit(root, `${CHIP}/custom-elements.json`, (s) => {
    const cem = JSON.parse(s);
    cem.modules.push({
      kind: "javascript-module",
      path: "src/components/ChipGroup.tsx",
      declarations: [
        { kind: "class", name: "ChipGroup", tagName: "ds-chip-group", customElement: true },
      ],
    });
    return JSON.stringify(cem);
  });
  const story = "stories/atoms/chip/chip.stories.ts";
  edit(root, story, (s) => s.replace(/component: (["'])ds-chip\1/, `component: "ds-chip-group"`));
  const ok = run("check-components.mjs", root);
  assert.ok(ok.ok, ok.out);
  edit(root, story, (s) => s.replace(`component: "ds-chip-group"`, `component: "ds-button"`));
  const r = run("check-components.mjs", root);
  assert.equal(r.ok, false);
  assert.match(r.out, /stories must set component: 'ds-chip'/);
});

test("check-components fails when an atom depends on another component", () => {
  const root = chipFixture();
  edit(root, `${CHIP}/package.json`, (s) => {
    const pkg = JSON.parse(s);
    pkg.dependencies["@karinmelissa/ds-button"] = "workspace:^";
    return JSON.stringify(pkg, null, 2);
  });
  const r = run("check-components.mjs", root);
  assert.equal(r.ok, false);
  assert.match(
    r.out,
    /an atom may depend only on ds-icon and ds-core, not @karinmelissa\/ds-button/,
  );
});

// --- create-component -----------------------------------------------------------------
test("create-component writes files that Prettier leaves unchanged", () => {
  const root = fixture([
    "package.json",
    ".prettierrc.json",
    ".prettierignore",
    "packages/atoms/ds-checkbox/package.json",
  ]);
  const r = spawnSync(
    process.execPath,
    [path.join(repo, "scripts", "create-component.mjs"), "probe-thing", "--description", "Probe"],
    { env: { ...process.env, DS_ROOT: root }, encoding: "utf8" },
  );
  assert.equal(r.status, 0, r.stdout + r.stderr);
  const created = [
    "packages/atoms/ds-probe-thing/src",
    "packages/atoms/ds-probe-thing/package.json",
    "stories/atoms/probe-thing",
    ".changeset/new-ds-probe-thing.md",
  ];
  const check = spawnSync(
    process.execPath,
    [path.join(repo, "node_modules/prettier/bin/prettier.cjs"), "--check", ...created],
    { cwd: root, encoding: "utf8" },
  );
  assert.equal(check.status, 0, check.stdout + check.stderr);
  // the story imports the repo's define(), not @atomico/storybook (removed, Atomico 1 only)
  const story = fs.readFileSync(
    path.join(root, "stories/atoms/probe-thing/probe-thing.stories.ts"),
    "utf8",
  );
  assert.match(story, /from "\.\.\/\.\.\/define"/);
});

// --- jsx-a11y --------------------------------------------------------------------------
// Atomico writes DOM handlers in lowercase (onclick, onkeydown). The jsx-a11y rules must
// still see them, or a <div onclick> with no keyboard support passes lint.
test("jsx-a11y reports Atomico's lowercase handlers", () => {
  const r = spawnSync(
    process.execPath,
    [
      path.join(repo, "node_modules/eslint/bin/eslint.js"),
      "--stdin",
      "--stdin-filename",
      "packages/atoms/ds-probe/src/components/Probe.tsx",
      "--format",
      "json",
    ],
    {
      cwd: repo,
      encoding: "utf8",
      input: `export const v = (f: () => void) => (
  <host>
    <div onclick={f}>a</div>
    <span role="button" onclick={f} onkeydown={f}>b</span>
    <div onmouseover={f} role="img" aria-label="c">c</div>
  </host>
);
`,
    },
  );
  const rules = JSON.parse(r.stdout)[0].messages.map((m) => m.ruleId);
  for (const rule of [
    "jsx-a11y/click-events-have-key-events",
    "jsx-a11y/no-static-element-interactions",
    "jsx-a11y/interactive-supports-focus",
    "jsx-a11y/mouse-events-have-key-events",
  ])
    assert.ok(rules.includes(rule), `${rule} missing from ${rules.join(", ")}`);
});

// --- check-tokens ---------------------------------------------------------------------
const TOKEN_SOURCES = [
  "public/themes/css",
  "packages/ds-tokens/typography",
  "packages/ds-tokens/layout",
  `${CHIP}/src`,
];

test("check-tokens passes when every token a component reads exists", () => {
  const r = run("check-tokens.mjs", fixture(TOKEN_SOURCES));
  assert.ok(r.ok, r.out);
});

test("check-tokens fails on a token that does not exist, and allows a fallback", () => {
  const root = fixture(TOKEN_SOURCES);
  edit(
    root,
    `${CHIP}/src/css/chip.style.ts`,
    (s) =>
      `${s}\nexport const extra = \`:host { color: var(--ds-color-nope); gap: var(--ds-nope-2, 4px); }\`;\n`,
  );
  const r = run("check-tokens.mjs", root);
  assert.equal(r.ok, false);
  assert.match(r.out, /--ds-color-nope/);
  assert.doesNotMatch(r.out, /--ds-nope-2/);
});

// --- check-contrast -------------------------------------------------------------------
test("check-contrast passes on the generated styles", () => {
  const r = run("check-contrast.mjs", fixture(["public/themes/css"]));
  assert.ok(r.ok, r.out);
});

test("check-contrast fails when a role pair drops below AA", () => {
  const root = fixture(["public/themes/css"]);
  // a light grey text on the light surface
  edit(root, "public/themes/css/terminal.css", (s) =>
    s.replace(/(--ds-color-text-primary:\s*)[^;]+;/, "$1 light-dark(#cccccc, #EFE9DD);"),
  );
  const r = run("check-contrast.mjs", root);
  assert.equal(r.ok, false);
  assert.match(r.out, /terminal\.css light: --ds-color-text-primary on/);
  assert.doesNotMatch(r.out, /terminal\.css dark: --ds-color-text-primary/);
});

test("check-contrast checks the tooltip pair (text-inverse on surface-inverse)", () => {
  const root = fixture(["public/themes/css"]);
  // a dark text on the dark inverse surface of the light mode
  edit(root, "public/themes/css/terminal.css", (s) =>
    s.replace(/(--ds-color-text-inverse:\s*)[^;]+;/, "$1 light-dark(#333333, #1D1E22);"),
  );
  const r = run("check-contrast.mjs", root);
  assert.equal(r.ok, false);
  assert.match(r.out, /terminal\.css light: --ds-color-text-inverse on --ds-color-surface-inverse/);
});
