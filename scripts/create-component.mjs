// Scaffold a new component package that follows component-creation-guide.md.
//
//   pnpm run new:component <name> [--level atoms|molecules] [--description "..."]
//   pnpm run new:component badge --level atoms --description "Small status label"
//
// Creates packages/<level>/ds-<name>/ (package.json, shared configs, component,
// prop types, styles, spec, README), its story and a changeset. Dependency
// versions are copied from ds-checkbox, the reference package, so they never drift.
// Afterwards: pnpm install && pnpm --filter <scope>/ds-<name> build
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import * as prettier from "prettier";

// DS_ROOT: scaffold into another tree (the script tests use a fixture copy)
const root =
  process.env.DS_ROOT ?? path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    level: { type: "string", default: "atoms" },
    description: { type: "string", default: "" },
    "dry-run": { type: "boolean", default: false },
  },
});

const fail = (msg) => {
  console.error(`create-component: ${msg}`);
  process.exit(1);
};

const raw = (positionals[0] ?? "").replace(/^ds-/, "");
if (!/^[a-z][a-z0-9]*(-[a-z0-9]+)*$/.test(raw))
  fail(`name must be kebab-case (e.g. "badge", "date-picker"), got "${positionals[0] ?? ""}"`);
if (!["atoms", "molecules"].includes(values.level)) fail(`--level must be "atoms" or "molecules"`);

const name = raw; // kebab: date-picker
const Name = name.replace(/(^|-)([a-z0-9])/g, (_, __, c) => c.toUpperCase()); // DatePicker
const tag = `ds-${name}`;
const pkgDir = path.join(root, "packages", values.level, tag);
const storyDir = path.join(root, "stories", values.level, name);
const title = `${values.level[0].toUpperCase()}${values.level.slice(1)}/${Name.replace(/([a-z])([A-Z])/g, "$1 $2")}`;
const description = values.description || `${Name} component`;

if (fs.existsSync(pkgDir)) fail(`${path.relative(root, pkgDir)} already exists`);

const reference = JSON.parse(
  fs.readFileSync(path.join(root, "packages/atoms/ds-checkbox/package.json"), "utf8"),
);
const scope = reference.name.split("/")[0];

const pkg = {
  name: `${scope}/${tag}`,
  publishConfig: reference.publishConfig,
  description,
  license: reference.license,
  repository: { ...reference.repository, directory: `packages/${values.level}/${tag}` },
  version: "0.0.0",
  type: "module",
  scripts: reference.scripts,
  dependencies: reference.dependencies,
  devDependencies: reference.devDependencies,
  // filled in by the build (exports) and by scripts/prune-exports.cjs
  exports: {},
  types: "types/index.d.ts",
  customElements: "custom-elements.json",
  files: ["lib", "types", "custom-elements.json"],
};

const files = {
  [path.join(pkgDir, "package.json")]: JSON.stringify(pkg, null, 2) + "\n",
  [path.join(pkgDir, "tsconfig.json")]:
    `{\n  "extends": "@karinmelissa/config/tsconfig.base.json"\n}\n`,
  [path.join(pkgDir, "tsconfig.build.json")]:
    `{\n  "extends": "@karinmelissa/config/tsconfig.build.json"\n}\n`,
  [path.join(pkgDir, "vite.config.mts")]:
    `export { default } from "@karinmelissa/config/vite.config.js";\n`,
  [path.join(pkgDir, "vitest.config.ts")]:
    `export { default } from "@karinmelissa/config/vitest.config.js";\n`,
  [path.join(pkgDir, ".gitignore")]: "node_modules\nlib\ntypes\ncoverage\ncustom-elements.json\n",

  [path.join(pkgDir, "src/index.tsx")]: `import { ${Name} } from './components/${Name}';
export { ${Name} } from './components/${Name}';

if (!customElements.get('${tag}')) customElements.define('${tag}', ${Name});
`,

  [path.join(pkgDir, `src/components/${Name}.type.ts`)]: `export const ${Name}T = {
	variant: {
		type: String,
		reflect: true,
		value: (): 'default' | 'subtle' => 'default',
	},
	disabled: {
		type: Boolean,
		reflect: true,
		value: (): boolean => false,
	},
};
`,

  [path.join(pkgDir, `src/css/${name}.style.ts`)]: `import { css } from 'atomico';

// Public custom properties: --ds-${name}--{property}, each documented with @cssprop in
// ${Name}.tsx. Private helpers: --_${name}-{what}. Read only roles (--ds-color-*), shape
// (--ds-radius-*, --ds-border-width, --ds-motion-*), text styles (--ds-type-*) and spacing
// (--ds-space-*), with the Terminal light value as fallback; never --ds-globals-*.
export const ${Name.charAt(0).toLowerCase() + Name.slice(1)}Style = css\`
	:host {
		--ds-${name}--background: var(--ds-color-surface-raised, #fbf9f4);
		--ds-${name}--color: var(--ds-color-text-primary, #17181c);
		--ds-${name}--border-color: var(--ds-color-border, #17181c);
		--ds-${name}--radius: var(--ds-radius-control, 0);
		display: inline-block;
	}

	:host([variant='subtle']) {
		--ds-${name}--background: var(--ds-color-surface-sunken, #e8e1d3);
	}

	:host([disabled]) {
		--ds-${name}--color: var(--ds-color-text-disabled, #7a766e);
	}

	.${tag} {
		background: var(--ds-${name}--background);
		color: var(--ds-${name}--color);
		border: var(--ds-border-width, 1.5px) solid var(--ds-${name}--border-color);
		border-radius: var(--ds-${name}--radius);
		font-family: var(--ds-type-body-family, 'Space Grotesk', system-ui, sans-serif);
		font-size: var(--ds-type-body-size, 1rem);
		line-height: var(--ds-type-body-line-height, 1.5);
		padding: var(--ds-space-2, 0.5rem) var(--ds-space-4, 1rem);
	}
\`;
`,

  [path.join(pkgDir, `src/components/${Name}.tsx`)]: `import { c, type InferProps } from 'atomico';
import { ${Name}T } from './${Name}.type';
import { ${Name.charAt(0).toLowerCase() + Name.slice(1)}Style } from '../css/${name}.style';

/**
 * ${description}
 *
 * @slot - Content of the ${tag}
 * @cssprop --ds-${name}--background - Background (surface-raised)
 * @cssprop --ds-${name}--color - Text colour (text-primary)
 * @cssprop --ds-${name}--border-color - Border colour (border)
 * @cssprop --ds-${name}--radius - Corner radius (--ds-radius-control)
 */
function ${Name}View({ disabled }: InferProps<typeof ${Name}T>) {
	return (
		<host shadowDom>
			<div className="${tag}" part="base" aria-disabled={disabled ? 'true' : undefined}>
				<slot></slot>
			</div>
		</host>
	);
}

// Events: useEvent('ds-<verb>', { bubbles: true, composed: true }) inside the view.
export const ${Name} = c(${Name}View, {
	props: ${Name}T,
	styles: [${Name.charAt(0).toLowerCase() + Name.slice(1)}Style],
});
`,

  [path.join(pkgDir, `src/components/${Name}.spec.tsx`)]:
    `import { html } from '@karinmelissa/config/html';
import { fixture } from '@karinmelissa/config/test-dom';
import { describe, test, expect } from 'vitest';
import { ${Name} } from '../index';

describe('${tag}', () => {
	test('props por defecto', async () => {
		const el: any = fixture(html\`<\${${Name}}></\${${Name}}>\`);
		await el.mounted;
		expect(el.variant).toBe('default');
		expect(el.disabled).toBe(false);
	});

	test('refleja variant y disabled como atributos', async () => {
		const el: any = fixture(html\`<\${${Name}} variant="subtle" disabled></\${${Name}}>\`);
		await el.mounted;
		await el.updated; // attributes are reflected in the update cycle
		expect(el.getAttribute('variant')).toBe('subtle');
		expect(el.hasAttribute('disabled')).toBe(true);
	});

	test('se actualiza al cambiar una prop', async () => {
		const el: any = fixture(html\`<\${${Name}}></\${${Name}}>\`);
		await el.mounted;
		el.disabled = true;
		await el.updated;
		expect(el.shadowRoot.querySelector('.${tag}').getAttribute('aria-disabled')).toBe('true');
	});

	test('renderiza el contenido en el slot por defecto', async () => {
		const el: any = fixture(html\`<\${${Name}}><span>Contenido</span></\${${Name}}>\`);
		await el.mounted;
		expect(el.shadowRoot.querySelector('slot:not([name])')).not.toBeNull();
		expect(el.querySelector('span').textContent).toBe('Contenido');
	});

	test('cargar el módulo dos veces no lanza error', async () => {
		// a new URL makes the browser run index.tsx again, with ${tag} already defined
		// (vi.resetModules alone does not re-run an ES module in browser mode)
		const again = '../index.tsx?twice';
		await expect(import(/* @vite-ignore */ again)).resolves.toBeDefined();
		expect(customElements.get('${tag}')).toBe(${Name});
	});
});
`,

  [path.join(pkgDir, "README.md")]: `# ${scope}/${tag}

${description}

## Install

\`\`\`bash
npm install ${scope}/${tag}
\`\`\`

## Usage

\`\`\`js
import '${scope}/${tag}';
\`\`\`

\`\`\`html
<${tag} variant="subtle">Content</${tag}>
\`\`\`

The API section below (attributes, properties, events, slots and CSS custom
properties) is generated from \`custom-elements.json\` by \`pnpm run docs\`.
`,

  [path.join(storyDir, `${name}.stories.ts`)]: `import { define } from '../../define';
import { ${Name} } from '${scope}/${tag}';
import { html } from '@karinmelissa/config/html';
import { expect } from 'storybook/test';
import { part, shadowOf } from '../../shadow';

// One story per state the component can reach. Interactive states get a play
// function: query the shadow root with shadowOf()/part() (the canvas queries of
// Testing Library do not cross shadow boundaries) and pass events as fn() args.
const { args, argTypes } = define(${Name}, {
	argTypes: {
		variant: { control: 'select', options: ['default', 'subtle'] },
		disabled: { control: 'boolean' },
		label: { control: 'text', description: 'Default slot content' },
	},
});

type ${Name}Args = typeof ${Name}.props & { label: string };

export default {
	title: '${title}',
	component: '${tag}',
	args: { ...args, label: '${Name}' },
	argTypes,
	render: (props: ${Name}Args) =>
		html\`<${tag} variant=\${props.variant} disabled=\${props.disabled}>\${props.label}</${tag}>\`,
	parameters: {
		docs: { canvas: { sourceState: 'shown' } },
		layout: 'centered',
	},
	tags: ['autodocs'],
};

export const Playground = {};

export const Subtle = { args: { variant: 'subtle', label: 'Subtle ${name}' } };

export const Disabled = {
	args: { disabled: true, label: 'Disabled ${name}' },
	play: async ({ canvasElement }) => {
		const { root } = await shadowOf(canvasElement, '${tag}');
		await expect(part(root, '.${tag}')).toHaveAttribute('aria-disabled', 'true');
	},
};
`,

  [path.join(root, ".changeset", `new-${tag}.md`)]: `---
"${scope}/${tag}": minor
---

New component \`<${tag}>\`: ${description}.
`,
};

// Written already formatted with the repository's Prettier config, so a new package
// starts clean (format:check passes) and its diff shows only the real design.
const ignorePath = path.join(root, ".prettierignore");
for (const [file, content] of Object.entries(files)) {
  const { ignored, inferredParser } = await prettier.getFileInfo(file, { ignorePath });
  if (!ignored && inferredParser)
    files[file] = await prettier.format(content, {
      ...(await prettier.resolveConfig(file)),
      filepath: file,
    });
}

for (const [file, content] of Object.entries(files)) {
  if (values["dry-run"]) {
    console.log(`would create ${path.relative(root, file)}`);
    continue;
  }
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content);
  console.log(`created ${path.relative(root, file).replaceAll("\\", "/")}`);
}

// Stories live at the repository root and import the package, so the root must
// depend on it (pnpm does not hoist workspace packages).
if (!values["dry-run"]) {
  const rootPkgFile = path.join(root, "package.json");
  const rootPkg = JSON.parse(fs.readFileSync(rootPkgFile, "utf8"));
  rootPkg.devDependencies = Object.fromEntries(
    Object.entries({ ...rootPkg.devDependencies, [pkg.name]: "workspace:*" }).sort(([a], [b]) =>
      a.localeCompare(b),
    ),
  );
  fs.writeFileSync(rootPkgFile, JSON.stringify(rootPkg, null, 2) + "\n");
  console.log(`updated package.json (devDependencies: ${pkg.name})`);
}

console.log(`
Next steps:
  pnpm install                                       # link the new workspace package
  pnpm --filter ${scope}/${tag} build
  pnpm --filter ${scope}/${tag} test:coverage
  pnpm run cem && pnpm run docs                     # manifest + README API section + llms.txt
  pnpm run test:stories && pnpm run check:components # story tests in Chrome + component contract
Then replace the placeholder props, markup and tokens with the real design.`);
