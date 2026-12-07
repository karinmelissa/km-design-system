// Usage: node scripts/check-components.mjs   (after build-all: also checks the manifests)
//
// The component contract: what every component package must have, whether a person
// or an AI agent wrote it. CI runs it, so a component that skips a step fails the PR
// with the list of what is missing instead of passing review unnoticed.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

// DS_ROOT: run the check on another tree (the script tests use fixture copies)
const root =
  process.env.DS_ROOT ?? path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const LEVELS = ["atoms", "molecules", "organisms"];
const rootPkg = JSON.parse(fs.readFileSync(path.join(root, "package.json"), "utf8"));
const rootLicense = rootPkg.license;
const read = (file) => (fs.existsSync(file) ? fs.readFileSync(file, "utf8") : null);
const sources = (dir) =>
  fs.existsSync(dir)
    ? fs.readdirSync(dir, { recursive: true }).map((f) => String(f).replaceAll("\\", "/"))
    : [];

const problems = [];
let count = 0;

for (const level of LEVELS) {
  const levelDir = path.join(root, "packages", level);
  if (!fs.existsSync(levelDir)) continue;
  for (const dirName of fs.readdirSync(levelDir)) {
    const pkgDir = path.join(levelDir, dirName);
    const pkg = JSON.parse(read(path.join(pkgDir, "package.json")) ?? "{}");
    const name = dirName.replace(/^ds-/, "");
    const tag = `ds-${name}`;
    const src = sources(path.join(pkgDir, "src"));
    const story = read(path.join(root, "stories", level, name, `${name}.stories.ts`));
    const manifest = JSON.parse(read(path.join(pkgDir, "custom-elements.json")) ?? "null");
    const tags = (manifest?.modules ?? [])
      .flatMap((m) => m.declarations ?? [])
      .map((d) => d.tagName);
    const fail = (msg) => problems.push(`${level}/${dirName}: ${msg}`);
    count++;

    if (!/^ds-[a-z][a-z0-9-]*$/.test(dirName)) fail(`folder must be named ds-<kebab-case>`);
    if (pkg.name !== `@karinmelissa/${tag}`) fail(`package.json name must be @karinmelissa/${tag}`);
    if (!pkg.description) fail(`package.json needs a description (used by llms.txt)`);
    if (pkg.license !== rootLicense)
      fail(`package.json needs "license": "${rootLicense}" (see LICENSE)`);
    if (
      !(read(path.join(pkgDir, "src/index.tsx")) ?? "").includes(
        `customElements.define('${tag}'`,
      ) &&
      !(read(path.join(pkgDir, "src/index.tsx")) ?? "").includes(`customElements.define("${tag}"`)
    )
      fail(`src/index.tsx must register <${tag}> with customElements.define`);
    if (!src.some((f) => /\.(spec|test)\.tsx?$/.test(f)))
      fail(`needs unit tests (src/components/<Name>.spec.tsx)`);
    if (!story) fail(`needs stories at stories/${level}/${name}/${name}.stories.ts`);
    else {
      // a package may declare more than one element (ds-radio-group in ds-radio): the
      // stories document any of them
      const own = [...new Set([tag, ...tags])];
      if (
        !own.some((t) => story.includes(`component: '${t}'`) || story.includes(`component: "${t}"`))
      )
        fail(`stories must set component: '${tag}' (links them to the manifest)`);
      if (!/\bplay:\s*async/.test(story)) fail(`stories need at least one play function`);
    }
    // atoms are independent: only the icon set and the shared hooks
    if (level === "atoms")
      for (const dep of Object.keys(pkg.dependencies ?? {}))
        if (
          dep.startsWith("@karinmelissa/") &&
          !["@karinmelissa/ds-icon", "@karinmelissa/ds-core"].includes(dep)
        )
          fail(`an atom may depend only on ds-icon and ds-core, not ${dep}`);
    if (rootPkg.devDependencies?.[pkg.name] !== "workspace:*")
      fail(`root package.json needs "${pkg.name}": "workspace:*"`);
    if (!manifest) fail(`custom-elements.json missing: run pnpm run build-all`);
    else if (!tags.includes(tag)) fail(`custom-elements.json does not declare <${tag}>`);
    if (!(read(path.join(pkgDir, "README.md")) ?? "").includes("<!-- api:start -->"))
      fail(`README.md needs the API section: run pnpm run docs`);

    // Atomico 2 shape: config passed to c(), ds-* events only, no wrappers, ./jsx types
    const code = src
      .filter((f) => /\.tsx?$/.test(f) && !/\.(spec|test)\.tsx?$/.test(f))
      .map((f) => ({ f, text: read(path.join(pkgDir, "src", f)) ?? "" }));
    for (const { f, text } of code) {
      if (/\w+\.(props|styles)\s*=/.test(text))
        fail(
          `src/${f}: Atomico 1 shape (X.props = / X.styles =); pass them to c(view, { props, styles })`,
        );
      for (const m of text.matchAll(/useEvent(?:<[^>]*>)?\(\s*['"]([A-Za-z-]+)['"]/g)) {
        if (!m[1].startsWith("ds-"))
          fail(`src/${f}: event "${m[1]}" must be named ds-<verb> (3.0 removed the 1.x names)`);
      }
    }
    // Colours come from the semantic roles (--ds-color-*): no primitive palette step,
    // and a literal colour only as the fallback of a role, var(--ds-color-x, #hex)
    for (const { f, text } of code) {
      const primitive = text.match(/--ds-(primary-color|globals-color|brand|c)-[\w-]+/);
      if (primitive) fail(`src/${f}: reads the primitive ${primitive[0]}; use a --ds-color-* role`);
      for (const m of text.matchAll(/#[0-9a-fA-F]{3,8}\b|\brgba?\(/g)) {
        const before = text.slice(Math.max(0, m.index - 80), m.index);
        // whitespace allowed: Prettier wraps long var(...) calls over several lines
        if (!/var\(\s*--ds-color-[^,()]+,\s*$/.test(before))
          fail(
            `src/${f}: literal colour ${m[0]} outside a role fallback; use var(--ds-color-<role>, ${m[0]}…)`,
          );
      }
    }
    // Component tokens (3.0): every custom property a component declares is public
    // --ds-<name>--* or a private helper --_<name>-* (4.0)
    for (const { f, text } of code) {
      const old = text.match(/--ds-(chips|input|select)-(?!-)[a-z][\w-]*/);
      if (old) fail(`src/${f}: ${old[0]} uses the 2.x token prefix; name it --ds-<name>--*`);
      for (const m of text.matchAll(/(?:^|[\s{;])(--[a-zA-Z_][\w-]*)\s*:/gm))
        if (!/^--ds-[a-z][a-z0-9-]*?--[a-z0-9]/.test(m[1]) && !m[1].startsWith(`--_${name}-`))
          fail(
            `src/${f}: declares ${m[1]}; component custom properties are --ds-<name>--* (public) or --_${name}-* (private)`,
          );
    }
    // 4.0: components read the KM layers (roles, shape, text styles, --ds-space-*), never
    // the global scales; and every public property of their own is documented (@cssprop)
    const documented = new Set(
      code.flatMap(({ text }) => [...text.matchAll(/@cssprop\s+(--[\w-]+)/g)].map((m) => m[1])),
    );
    for (const { f, text } of code) {
      for (const m of new Set(
        [...text.matchAll(/var\(\s*(--ds-globals-[\w-]+)/g)].map((m) => m[1]),
      ))
        fail(
          `src/${f}: reads ${m}; use the shape tokens, --ds-type-* or --ds-space-* (never --ds-globals-*)`,
        );
      for (const m of new Set(
        [...text.matchAll(/(?:^|[\s{;])(--ds-[a-z][a-z0-9-]*?--[\w-]+)\s*:/gm)].map((m) => m[1]),
      ))
        if (m.startsWith(`--ds-${name}--`) && !documented.has(m))
          fail(`src/${f}: declares ${m} without an @cssprop tag (public CSS API, see AGENTS.md)`);
    }
    // One way to write a component: props in <Name>.type.ts, styles in src/css/, no
    // hard-coded visible text, a typed detail for every event that carries one
    for (const { f, text } of code) {
      if (/\.tsx$/.test(f) && /\bcss`/.test(text))
        fail(`src/${f}: styles belong in src/css/<name>.style.ts, not in the component file`);
      if (/\bcss`/.test(text) && !f.startsWith("css/")) fail(`src/${f}: styles belong in src/css/`);
      for (const m of text.matchAll(/\bc\(\s*\w+\s*,\s*\{[^}]*?\bprops:\s*(\w+)/g)) {
        const fromType = new RegExp(
          `import\\s*\\{[^}]*\\b${m[1]}\\b[^}]*\\}\\s*from\\s*["']\\./\\w+\\.type["']`,
        );
        if (!fromType.test(text))
          fail(`src/${f}: props (${m[1]}) must be imported from ./<Name>.type`);
      }
      if (/\.tsx$/.test(f)) {
        // text between tags, and literal accessible names: use a prop with a default instead
        for (const t of text.matchAll(/>\s*([\p{L}][^<>{}]*?)\s*<\//gu))
          fail(`src/${f}: visible text "${t[1]}" in JSX; make it a prop (see AGENTS.md)`);
        for (const a of text.matchAll(/\b(aria-label|title|placeholder|alt)="([^"]*\p{L}[^"]*)"/gu))
          fail(`src/${f}: literal ${a[1]}="${a[2]}"; make it a prop (see AGENTS.md)`);
      }
      // icons come from the set: ds-icon is the only package that draws SVG
      if (tag !== "ds-icon" && /<svg[\s>]|data:image\/svg/.test(text))
        fail(`src/${f}: inline SVG; render <ds-icon name="…"> (add a missing icon to the set)`);
      // a default text is the prop's default in <Name>.type.ts, not a fallback in the view
      if (/\.tsx$/.test(f))
        for (const m of text.matchAll(/(?:\|\||\?\?)\s*(["'`])([^"'`]*\p{L}[^"'`]*)\1/gu))
          fail(
            `src/${f}: fallback text "${m[2]}" after || or ??; make it the prop's default in <Name>.type.ts`,
          );
      // the view is a named function declared on its own: c(<Name>View, { … })
      if (/(?<![\w.$])c\(\s*(?:function\b|async\b|\(|[A-Za-z_$][\w$]*\s*=>)/.test(text))
        fail(`src/${f}: view defined inside c(); declare function <Name>View and pass it to c()`);
      for (const m of text.matchAll(/const\s+(\w+)\s*=\s*useEvent\(\s*["'](ds-[\w-]+)["']/g)) {
        const call = new RegExp(`\\b${m[1]}\\(\\s*[^)\\s]`);
        if (call.test(text))
          fail(
            `src/${f}: ${m[2]} carries a detail; declare its type: useEvent<Detail>("${m[2]}", …)`,
          );
      }
    }
    if (pkg.peerDependencies?.["@atomico/react"] || pkg.peerDependencies?.["@atomico/vue"])
      fail(`no framework wrappers: remove the @atomico/react / @atomico/vue peers`);
    if (manifest && !pkg.exports?.["./jsx"])
      fail(`package.json must export ./jsx: run pnpm run build-all`);
  }
}

if (problems.length) {
  console.error(
    `check-components: ${problems.length} problem(s)\n${problems.map((p) => `  - ${p}`).join("\n")}`,
  );
  process.exit(1);
}
console.log(`check-components: ${count} packages follow the component contract`);
