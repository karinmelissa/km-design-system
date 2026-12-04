// Usage: node scripts/generate-cem.mjs   (run after the build; part of build-all)
//
// Writes a Custom Elements Manifest (schema 2.1, https://github.com/webcomponents/custom-elements-manifest)
// to every component package: packages/<group>/<pkg>/custom-elements.json.
// The standard analyzer only understands class-based elements; Atomico components
// are functions with a `props` object, so this script combines two sources:
//   - runtime: the built lib/index.js is loaded in jsdom to read each component's `props`
//     (name, type, default, reflect);
//   - source:  tag names (customElements.define), literal union types of props,
//     events (useEvent), slots (<slot>) and component CSS custom properties.
// Consumers: IDEs, Storybook and AI agents get the real API of each element.
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL, fileURLToPath } from "node:url";
import { JSDOM } from "jsdom";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

// Minimal browser globals so Atomico can load in Node
const dom = new JSDOM("<!doctype html><html><body></body></html>");
for (const key of Object.getOwnPropertyNames(dom.window)) {
  if (!(key in globalThis)) {
    try {
      globalThis[key] = dom.window[key];
    } catch {
      /* read-only global */
    }
  }
}

const readSources = (dir) =>
  fs
    .readdirSync(dir, { recursive: true })
    .filter((f) => /\.tsx?$/.test(f) && !/\.(spec|test)\.tsx?$/.test(f))
    .map((f) => fs.readFileSync(path.join(dir, f), "utf8"))
    .join("\n");

// Source of one component: the file that declares `export const <Name> = c(`
// plus the local modules it imports (styles, prop types).
function componentSource(srcDir, exportName) {
  const files = fs
    .readdirSync(srcDir, { recursive: true })
    .filter((f) => /\.tsx?$/.test(f) && !/\.(spec|test)\.tsx?$/.test(f))
    .map((f) => path.join(srcDir, f));
  const declares = new RegExp(`export const ${exportName}\\s*=\\s*c\\(`);
  const file = files.find((f) => declares.test(fs.readFileSync(f, "utf8")));
  if (!file) return "";
  const seen = new Set();
  const read = (f) => {
    if (!f || seen.has(f)) return "";
    seen.add(f);
    const text = fs.readFileSync(f, "utf8");
    const imports = [...text.matchAll(/from\s+['"](\.{1,2}\/[^'"]+)['"]/g)].map((m) => {
      const base = path.resolve(path.dirname(f), m[1]);
      return [base, `${base}.ts`, `${base}.tsx`].find(
        (c) => fs.existsSync(c) && fs.statSync(c).isFile(),
      );
    });
    // imports of other components (e.g. SelectOption from Select) are not part of this element
    return [text, ...imports.filter((i) => i && !declaresComponent(i)).map(read)].join("\n");
  };
  return read(file);
}
const declaresComponent = (f) => /export const \w+\s*=\s*c\(/.test(fs.readFileSync(f, "utf8"));

const uniq = (list) => [...new Set(list)];

// 1.x event names, still dispatched during 2.x next to their ds-* replacement
const DEPRECATED_EVENTS = {
  ChangeCheckbox: "ds-change",
  ClickChip: "ds-click",
  OnInput: "ds-input",
  OnChange: "ds-change",
  ChangeSelect: "ds-change",
  SearchSelect: "ds-search",
  OptionClick: "ds-option-click",
  CloseAlert: "ds-close",
  CloseModal: "ds-close",
};

// Detail type of useEvent<T>: inline, primitive, or a local `type T = {...}` alias,
// so the manifest (and the ./jsx types) carry its shape.
function detailType(generic, src) {
  if (!generic) return undefined;
  const name = generic.trim();
  const alias = src.match(new RegExp(`type\\s+${name}\\s*=\\s*(\\{[^}]*\\}|[^;]+);`));
  return (alias ? alias[1] : name).replace(/\s+/g, " ").trim();
}

function describeEvents(own) {
  const found = new Map();
  for (const m of own.matchAll(/useEvent(?:<([^>]*)>)?\(\s*['"]([A-Za-z-]+)['"]/g)) {
    if (!found.has(m[2])) found.set(m[2], detailType(m[1], own));
  }
  return [...found].map(([name, detail]) => ({
    name,
    type: { text: detail ? `CustomEvent<${detail}>` : "CustomEvent" },
    ...(DEPRECATED_EVENTS[name] && {
      deprecated: `Use \`${DEPRECATED_EVENTS[name]}\`; removed in 3.0.`,
    }),
  }));
}
const kebab = (s) => s.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
const typeName = (t) => (typeof t === "function" ? t.name : "unknown").toLowerCase();

function describeProp(name, def, src) {
  const config = typeof def === "function" ? { type: def } : (def ?? {});
  // literal union written as the return type of the default factory: value: (): "a" | "b" => "a"
  const literal = src.match(
    new RegExp(`\\b${name}\\s*:\\s*\\{[^}]*?value:\\s*\\(\\)\\s*:\\s*([^=]+?)\\s*=>`, "s"),
  );
  // or a type parameter: type: type<InputModeType>(String)
  const generic = src.match(
    new RegExp(`\\b${name}\\s*:\\s*\\{[^}]*?type:\\s*type<\\s*(\\w+)\\s*>`, "s"),
  );
  const raw = literal ? literal[1].trim() : generic ? generic[1] : typeName(config.type);
  const text = resolveAliases(raw, src);
  // a type parameter that is not a literal union (keyof typeof icons…) keeps the runtime type
  return {
    text: generic && !literal && !isLiteralUnion(text) ? typeName(config.type) : text,
    ...runtimeOf(config),
  };
}

const isLiteralUnion = (text) => text.split("|").every((p) => /^\s*"[^"]*"\s*$/.test(p));

// A local alias of a literal union (export type InputType = "text" | …) is replaced by the
// union: the manifest feeds the README API and the ./jsx types, which cannot import the
// package's private types. Any other alias is left as it is.
function resolveAliases(text, src) {
  return text
    .split("|")
    .map((part) => {
      const id = part.trim();
      if (!/^[A-Z]\w*$/.test(id)) return id;
      const alias = src.match(new RegExp(`export type ${id}\\s*=\\s*([^;]+);`));
      if (!alias) return id;
      const body = resolveAliases(alias[1].replace(/\s+/g, " ").replace(/^\s*\|\s*/, ""), src);
      return isLiteralUnion(body) ? body : id;
    })
    .join(" | ");
}

function runtimeOf(config) {
  let value = config.value;
  if (typeof value === "function" && config.type !== Function) {
    try {
      value = value();
    } catch {
      value = undefined;
    }
  }
  return { value, reflect: Boolean(config.reflect), type: config.type };
}

const manifests = [];
for (const group of ["atoms", "molecules"]) {
  for (const pkgName of fs.readdirSync(path.join(root, "packages", group))) {
    const dir = path.join(root, "packages", group, pkgName);
    const entry = path.join(dir, "lib", "index.js");
    if (!fs.existsSync(entry)) throw new Error(`${pkgName}: build first (missing lib/index.js)`);
    const src = readSources(path.join(dir, "src"));
    const tags = Object.fromEntries(
      [...src.matchAll(/customElements\.define\(\s*['"]([a-z0-9-]+)['"]\s*,\s*(\w+)\s*\)/g)].map(
        (m) => [m[2], m[1]],
      ),
    );
    const mod = await import(pathToFileURL(entry).href);
    const declarations = [];

    for (const [exportName, Component] of Object.entries(mod)) {
      const tagName = tags[exportName];
      if (!tagName || !Component?.props) continue;
      const own = componentSource(path.join(dir, "src"), exportName) || src;

      const attributes = [];
      const members = [];
      for (const [name, def] of Object.entries(Component.props)) {
        const p = describeProp(name, def, src);
        const isFunction = p.type === Function;
        const defaultValue =
          p.value === undefined || isFunction ? undefined : JSON.stringify(p.value);
        members.push({
          kind: "field",
          name,
          type: { text: p.text },
          ...(defaultValue !== undefined && { default: defaultValue }),
          ...(p.reflect && { reflects: true }),
          ...(!isFunction && { attribute: kebab(name) }),
        });
        if (!isFunction) {
          attributes.push({
            name: kebab(name),
            fieldName: name,
            type: { text: p.text },
            ...(defaultValue !== undefined && { default: defaultValue }),
          });
        }
      }

      declarations.push({
        kind: "class",
        name: exportName,
        customElement: true,
        tagName,
        attributes,
        members,
        // events and slots are read from the package sources
        events: describeEvents(own),
        slots: uniq(
          [...own.matchAll(/<slot\b([^>]*)>/g)].map(
            (m) => m[1].match(/\bname=["']([^"']+)["']/)?.[1] ?? "",
          ),
        ).map((name) => ({ name, description: name ? `Slot "${name}"` : "Default slot" })),
        cssProperties: uniq(
          [...own.matchAll(/(--ds-[a-z0-9-]+)\s*:/g)]
            .map((m) => m[1])
            .filter(
              (n) => !/^--ds-(globals|primary|color|brand|text|leading|tracking|gradient)-/.test(n),
            ),
        )
          .sort()
          .map((name) => ({ name })),
      });
    }

    if (declarations.length === 0) throw new Error(`${pkgName}: no custom elements found`);
    // Sub-elements (e.g. ds-select-option) are listed next to the main element
    const manifest = {
      schemaVersion: "2.1.0",
      readme: "",
      modules: [
        {
          kind: "javascript-module",
          path: "lib/index.js",
          declarations,
          exports: declarations.flatMap((d) => [
            { kind: "js", name: d.name, declaration: { name: d.name, module: "lib/index.js" } },
            {
              kind: "custom-element-definition",
              name: d.tagName,
              declaration: { name: d.name, module: "lib/index.js" },
            },
          ]),
        },
      ],
    };
    fs.writeFileSync(
      path.join(dir, "custom-elements.json"),
      JSON.stringify(manifest, null, 2) + "\n",
    );
    manifests.push(
      `${pkgName}: ${declarations.map((d) => `<${d.tagName}> ${d.members.length} props, ${d.events.length} events, ${d.slots.length} slots, ${d.cssProperties.length} css props`).join(" | ")}`,
    );
  }
}
console.log("custom-elements.json\n  " + manifests.join("\n  "));
