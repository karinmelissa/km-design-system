// Usage: node scripts/generate-docs.mjs [--check]   (after build-all: needs custom-elements.json)
//
// Turns the Custom Elements Manifest of every component package into docs, so the
// documented API is always the real one:
//   - packages/<level>/ds-<name>/README.md: the section between <!-- api:start -->
//     and <!-- api:end --> (added at the end when missing; the rest is hand-written);
//   - llms.txt: an index of the design system for AI agents and LLM tools
//     (https://llmstxt.org): every element with its package, attributes and events.
// --check writes nothing and exits 1 when a file is out of date (CI).
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const check = process.argv.includes("--check");
const START = "<!-- api:start -->";
const END = "<!-- api:end -->";
const LEVELS = ["atoms", "molecules", "organisms"];

const rel = (file) => path.relative(root, file).replaceAll("\\", "/");
// one line: types can span several lines (with CRLF) in the manifest
const flat = (text = "") => String(text).replace(/\s*\r?\n\s*/g, " ");
const esc = (text = "") => flat(text).replaceAll("|", "\\|");
const code = (text) => (text === undefined || text === "" ? "" : `\`${esc(text)}\``);

function table(headers, rows) {
  if (rows.length === 0) return "";
  return [
    `| ${headers.join(" | ")} |`,
    `|${headers.map(() => "---").join("|")}|`,
    ...rows.map((r) => `| ${r.join(" | ")} |`),
  ].join("\n");
}

function packages() {
  return LEVELS.flatMap((level) => {
    const dir = path.join(root, "packages", level);
    if (!fs.existsSync(dir)) return [];
    return fs.readdirSync(dir).map((name) => {
      const pkgDir = path.join(dir, name);
      const manifestFile = path.join(pkgDir, "custom-elements.json");
      const pkg = JSON.parse(fs.readFileSync(path.join(pkgDir, "package.json"), "utf8"));
      const manifest = fs.existsSync(manifestFile)
        ? JSON.parse(fs.readFileSync(manifestFile, "utf8"))
        : null;
      const elements = (manifest?.modules ?? [])
        .flatMap((m) => m.declarations ?? [])
        .filter((d) => d.customElement);
      return { level, name, pkgDir, pkg, manifestFile, elements };
    });
  });
}

function apiSection(elements) {
  const parts = [
    "## API",
    "",
    "_Generated from `custom-elements.json` by `pnpm run docs`. Do not edit this section by hand._",
  ];
  for (const el of elements) {
    parts.push("", `### \`<${el.tagName}>\``);
    if (el.description) parts.push("", el.description);
    const props = (el.members ?? []).filter((m) => m.kind === "field");
    const sections = [
      [
        "Properties",
        ["Property", "Attribute", "Type", "Default", "Reflects"],
        props.map((m) => [
          code(m.name),
          code(m.attribute),
          code(m.type?.text),
          code(m.default),
          m.reflects ? "yes" : "",
        ]),
      ],
      [
        "Events",
        ["Event", "Type", "Description"],
        (el.events ?? []).map((e) => [
          code(e.name),
          code(e.type?.text),
          esc(e.deprecated ? `Deprecated: ${e.deprecated}` : e.description),
        ]),
      ],
      [
        "Slots",
        ["Slot", "Description"],
        (el.slots ?? []).map((s) => [s.name ? code(s.name) : "(default)", esc(s.description)]),
      ],
      [
        "CSS custom properties",
        ["Property", "Description"],
        (el.cssProperties ?? []).map((c) => [code(c.name), esc(c.description)]),
      ],
      [
        "CSS parts",
        ["Part", "Description"],
        (el.cssParts ?? []).map((c) => [code(c.name), esc(c.description)]),
      ],
    ];
    for (const [title, headers, rows] of sections) {
      if (rows.length) parts.push("", `#### ${title}`, "", table(headers, rows));
    }
  }
  return parts.join("\n");
}

function readme(p) {
  const file = path.join(p.pkgDir, "README.md");
  const existing = fs.existsSync(file) ? fs.readFileSync(file, "utf8") : null;
  // hand-written READMEs may mix CRLF and LF: the generated file is always LF
  const current = (existing ?? `# ${p.pkg.name}\n\n${p.pkg.description ?? ""}\n`).replaceAll(
    "\r\n",
    "\n",
  );
  const block = `${START}\n${apiSection(p.elements)}\n${END}`;
  const next =
    current.includes(START) && current.includes(END)
      ? current.slice(0, current.indexOf(START)) +
        block +
        current.slice(current.indexOf(END) + END.length)
      : `${current.trimEnd()}\n\n${block}\n`;
  return { file, current: existing, next };
}

function llms(all) {
  const lines = [
    "# @karinmelissa/uikit",
    "",
    "> Design system of framework-agnostic Web Components built with Atomico (functional components + JSX, Shadow DOM, CSS-in-TS). Every component is its own npm package `@karinmelissa/ds-<name>` that registers the custom element `<ds-<name>>` and ships React 19 JSX types (`@karinmelissa/ds-<name>/jsx`); there are no framework wrappers: React 19, Vue and Preact render the custom elements directly. `ds-input`, `ds-checkbox` and `ds-select` are form-associated (they submit, reset and validate with their `<form>`). Styling comes from design tokens (CSS custom properties `--ds-*`) with 4 KM styles (`data-style`: terminal, groovy, tech, andalusian) and light/dark mode (`data-mode`).",
    "",
    "Usage: `import '@karinmelissa/ds-button';` then `<ds-button variant=\"primary\">Save</ds-button>`. Custom events are named `ds-<verb>` (`addEventListener('ds-change', ...)`); the 1.x names (`ChangeCheckbox`, `ClickChip`…) were removed in 3.0.",
    "",
    "## Components",
    "",
  ];
  for (const p of all) {
    for (const el of p.elements) {
      const attrs = (el.attributes ?? [])
        .map((a) => `${a.name}${a.type?.text ? `: ${flat(a.type.text)}` : ""}`)
        .join("; ");
      const events = (el.events ?? [])
        .map((e) => (e.deprecated ? `${e.name} (deprecated)` : e.name))
        .join(", ");
      const slots = (el.slots ?? []).map((s) => s.name || "default").join(", ");
      lines.push(
        `- [<${el.tagName}>](${rel(path.join(p.pkgDir, "README.md"))}): ${p.pkg.description ?? ""} Package \`${p.pkg.name}\` (${p.level}).` +
          (attrs ? ` Attributes: ${attrs}.` : "") +
          (events ? ` Events: ${events}.` : "") +
          (slots ? ` Slots: ${slots}.` : ""),
      );
    }
  }
  lines.push(
    "",
    "## Docs",
    "",
    "- [Component architecture](component-architecture.md): how a component is built (props, styles, tokens, events).",
    "- [Component creation guide](component-creation-guide.md): generator, file structure, tests and stories for a new component.",
    "- [Design tokens](DESIGN-SYSTEM-TOKENS.en.md): primitive, semantic (v2) and component tokens, themes and dark mode.",
    "- [Agent instructions](AGENTS.md): conventions and workflow for AI agents working in this repository.",
    "",
    "## Optional",
    "",
    "- Each package also ships `custom-elements.json` (Custom Elements Manifest 2.1) with the full API.",
    "",
  );
  return lines.join("\n");
}

const all = packages();
const missing = all.filter((p) => p.elements.length === 0).map((p) => rel(p.manifestFile));
if (missing.length) {
  console.error(
    `generate-docs: no custom elements in ${missing.join(", ")}. Run \`pnpm run build-all\` first.`,
  );
  process.exit(1);
}

const outputs = [
  ...all.map(readme),
  {
    file: path.join(root, "llms.txt"),
    current: fs.existsSync(path.join(root, "llms.txt"))
      ? fs.readFileSync(path.join(root, "llms.txt"), "utf8")
      : null,
    next: llms(all),
  },
];
const normalize = (text) => text?.replaceAll("\r\n", "\n");
const stale = outputs.filter((o) => normalize(o.current) !== o.next);

if (check) {
  if (stale.length) {
    console.error(
      `generate-docs: out of date: ${stale.map((o) => rel(o.file)).join(", ")}.\nRun \`pnpm run docs\` and commit the result.`,
    );
    process.exit(1);
  }
  console.log("generate-docs: docs are up to date");
} else {
  for (const o of stale) {
    fs.writeFileSync(o.file, o.next);
    console.log(`updated ${rel(o.file)}`);
  }
  if (!stale.length) console.log("generate-docs: docs are up to date");
}
