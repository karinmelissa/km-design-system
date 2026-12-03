# Component Creation Guide — @karinmelissa/uikit

Step-by-step reference for adding a new component to the monorepo. Each section covers what to create, what to put in it, and why.

> **Reference components:** `ds-checkbox` (atom) and `ds-alert` (molecule). Use them as your model when in doubt.

## Quick start: use the generator

```bash
pnpm run new:component badge --level atoms --description "Small status label"
pnpm install                               # links the new workspace package
pnpm --filter @karinmelissa/ds-badge build
pnpm --filter @karinmelissa/ds-badge test:coverage
pnpm run cem && pnpm run test:stories     # manifest + story tests in Chrome with axe
```

`scripts/create-component.mjs` creates everything described below: the package
(`package.json` with the dependency versions of `ds-checkbox`, shared configs), the
component, its prop types, styles that use the v2 semantic tokens, a spec, a README,
the story and a changeset. The generated component passes every CI gate as is;
replace its placeholder props, markup and tokens with the real design. The rest of
this guide explains each file.

---

## 0. Before you start

Answer these questions before creating any files:

| Question | Guidance |
|----------|----------|
| Which layer does it belong to? | **atom** if it has no dependency on other DS components. **molecule** if it composes one or more atoms. |
| What will it be named? | Always `ds-{name}` in kebab-case. E.g. `ds-badge`, `ds-tooltip` |
| What props does it need? | List types, default values, and whether each should reflect as an HTML attribute (`reflect: true`) |
| Does it consume design tokens? | If it uses system colors or spacing, define tokens in `{name}.style.ts` |
| Does it import another DS component? | Only allowed in molecules. Add the dependency in `package.json` |

---

## 1. File structure to create

```
packages/{layer}/ds-{name}/
├── src/
│   ├── components/
│   │   ├── {Name}.tsx          ← Main component
│   │   ├── {Name}.type.ts      ← Prop definitions
│   │   └── {Name}.spec.tsx     ← Tests
│   ├── css/
│   │   └── {name}.style.ts     ← CSS-in-TS tokens
│   └── index.tsx               ← Barrel + customElements.define
├── package.json
├── tsconfig.json
└── tsconfig.build.json
```

Where `{layer}` is `atoms` or `molecules`, `{Name}` is PascalCase (e.g. `Badge`) and `{name}` is kebab-case (e.g. `badge`).

---

## 2. Package config files

### `package.json`

Copy from `ds-button` and replace the name:

```json
{
  "name": "@karinmelissa/ds-{name}",
  "publishConfig": {
    "registry": "https://npm.pkg.github.com"
  },
  "description": "{Name} component",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "start": "vite",
    "build:types": "tsc -p tsconfig.build.json",
    "build:compile": "library \"src/**/*\"",
    "build:exports": "exports \"lib/**/*\" \"types/**/*\" --wrappers",
    "build": "pnpm run build:types && pnpm run build:compile && pnpm run build:exports",
    "test": "vitest run",
    "test:watch": "vitest",
    "test:coverage": "vitest run --coverage"
  },
  "dependencies": {
    "@atomico/hooks": "^4.0.0",
    "atomico": "latest"
  },
  "devDependencies": {
    "@atomico/exports": "^1.13.2",
    "@atomico/tsconfig": "^1.1.2",
    "@atomico/vite": "^2.7.0",
    "@vitest/coverage-v8": "^3.1.4",
    "jsdom": "^26.1.0",
    "typescript": "^4.8.4",
    "vite": "latest",
    "vitest": "^3.1.4"
  },
  "peerDependencies": {
    "@atomico/react": "*",
    "@atomico/vue": "*"
  },
  "peerDependenciesMeta": {
    "@atomico/react": { "optional": true },
    "@atomico/vue": { "optional": true }
  },
  "exports": {
    ".": {
      "types": "./types/index.d.ts",
      "default": "./lib/index.js"
    },
    "./react": {
      "types": "./wrapper/react.d.ts",
      "default": "./wrapper/react.js"
    },
    "./vue": {
      "types": "./wrapper/vue.d.ts",
      "default": "./wrapper/vue.js"
    }
  },
  "types": "types/index.d.ts"
}
```

> For a **molecule** that imports another DS component (e.g. `ds-button`), add it to `dependencies`:
> ```json
> "@karinmelissa/ds-button": "*"
> ```

---

### `tsconfig.json`, `tsconfig.build.json`, `vite.config.mts`, `vitest.config.ts`

They only extend or re-export the shared configuration in `packages/config`
(see its README), so a setting changes in one place for every package:

```json
// tsconfig.json
{ "extends": "@karinmelissa/config/tsconfig.base.json" }
// tsconfig.build.json
{ "extends": "@karinmelissa/config/tsconfig.build.json" }
```

```ts
// vite.config.mts
export { default } from "@karinmelissa/config/vite.config.js";
// vitest.config.ts (jsdom, coverage thresholds of 70%)
export { default } from "@karinmelissa/config/vitest.config.js";
```

Add `"@karinmelissa/config": "*"` to `devDependencies`.

---

## 3. Source files

### `src/components/{Name}.type.ts`

Define all props as an exported object. Each prop requires `type`, `reflect`, and `value`.

```ts
// src/components/Badge.type.ts
export const BadgeT = {
  label: {
    type: String,
    reflect: true,
    value: (): string => '',
  },
  variant: {
    type: String,
    reflect: true,
    value: (): 'default' | 'success' | 'error' | 'warning' => 'default',
  },
  size: {
    type: String,
    reflect: true,
    value: (): 'sm' | 'md' => 'md',
  },
};
```

**Prop rules:**
- `reflect: true` → syncs the prop as an HTML attribute. Always use it, except for objects and arrays.
- `value` as a function `()=>` → required when the type is a union (`"primary" | "secondary"`), so TypeScript infers the correct literal type.
- `value` as a direct value → valid for `Boolean` (`value: false`) and plain `String` props.

---

### `src/css/{name}.style.ts`

Defines the component's CSS tokens. The pattern is a function that receives the active variant and returns a CSS string with custom properties.

```ts
// src/css/badge.style.ts
export const getToken = (variant: string) => {
  const baseTokens = `
    :host {
      --ds-badge--background: var(--ds-globals-color-neutrals-10);
      --ds-badge--color: var(--ds-globals-color-neutrals-80);
      --ds-badge--border-radius: var(--ds-globals-border-radius-full, 9999px);
    }
  `;

  const tokens: Record<string, string> = {
    success: `
      ${baseTokens}
      :host {
        --ds-badge--background: var(--ds-globals-color-success-10);
        --ds-badge--color: var(--ds-globals-color-success-50);
      }
    `,
    error: `
      ${baseTokens}
      :host {
        --ds-badge--background: var(--ds-globals-color-error-10);
        --ds-badge--color: var(--ds-globals-color-error-50);
      }
    `,
  };

  return tokens[variant] ?? baseTokens;
};
```

**Custom property naming convention:** `--ds-{name}--{property}` (e.g. `--ds-badge--background`).

---

### `src/components/{Name}.tsx`

The main component. Follows the Atomico pattern: a function with `.props`, `.styles`, and a `c()` export.

```tsx
// src/components/Badge.tsx
import { c, css, Props } from 'atomico';
import { BadgeT } from './Badge.type';
import { getToken } from '../css/badge.style';

function BadgeComponent({ variant, size, label }: Props<typeof BadgeComponent>) {
  return (
    <host shadowDom>
      <style>{getToken(variant)}</style>
      <span class={`badge badge--${size}`}>
        <slot>{label}</slot>
      </span>
    </host>
  );
}

BadgeComponent.props = BadgeT;

BadgeComponent.styles = [
  css`
    :host {
      display: inline-flex;
    }

    .badge {
      background: var(--ds-badge--background);
      color: var(--ds-badge--color);
      border-radius: var(--ds-badge--border-radius);
      font-family: var(--ds-globals-font-family-primary, inherit);
      font-weight: 500;
      line-height: 1;
    }

    .badge--sm { padding: 2px 8px; font-size: 12px; }
    .badge--md { padding: 4px 12px; font-size: 14px; }
  `,
];

export const Badge = c(BadgeComponent);
```

**Component rules:**
- Always use `<host shadowDom>` as the root — it enables the shadow DOM.
- Inject `<style>{getToken(variant)}</style>` inside the host so reactive tokens re-evaluate on every render.
- Static styles go in `ComponentName.styles = [css`...`]`.
- Use `<slot>` for projected content. Use `name="start"` / `name="end"` for named slots.
- The final export wraps with Atomico's `c()`: `export const Badge = c(BadgeComponent)`.

---

### `src/index.tsx`

The package barrel. Exports the component and registers the custom element.

```tsx
// src/index.tsx
import { Badge } from './components/Badge';
export { Badge } from './components/Badge';

customElements.define('ds-badge', Badge);
```

> The custom element name **must match** the package name (`ds-{name}`).

---

### `src/components/{Name}.spec.tsx`

Tests written with Vitest and `@open-wc/testing`. The canonical pattern uses Atomico's `fixture`:

```tsx
// src/components/Badge.spec.tsx
import { html } from 'atomico';
import { fixture } from 'atomico/test-dom';
import { Badge } from '../index';
import { describe, test, expect } from 'vitest';

describe('Badge', () => {
  test('renders with default props', async () => {
    const el = await fixture(html`<${Badge}></${Badge}>`);
    await el.mounted;

    expect(el).to.have.property('variant').to.equal('default');
    expect(el).to.have.property('size').to.equal('md');
  });

  test('reflects variant as attribute', async () => {
    const el = await fixture(html`<${Badge} variant="success" />`);
    await el.updated;

    expect(el).to.have.property('variant').to.equal('success');
  });

  test('updates variant prop reactively', async () => {
    const el = await fixture(html`<${Badge} variant="default" />`);
    await el.updated;

    el.variant = 'error';
    await el.updated;

    expect(el).to.have.property('variant').to.equal('error');
  });
});
```

**Test rules:**
- File name: `{Name}.spec.tsx` (PascalCase, `.spec.tsx` extension).
- Use `await el.mounted` to verify the initial state after the first render.
- Use `await el.updated` after changing a prop to wait for the re-render.
- Cover at minimum: default prop values, `reflect: true` working as an attribute, and at least one reactive prop change.
- **Never** use `size="large"` when the type accepts `"lg"` — test values must be valid members of the union.

---

## 4. Pre-PR checklist

Before opening a PR with a new component, verify:

### Files
- [ ] `src/components/{Name}.tsx` created
- [ ] `src/components/{Name}.type.ts` created
- [ ] `src/components/{Name}.spec.tsx` created with real, uncommented tests
- [ ] `src/css/{name}.style.ts` placed inside `src/css/` (not at the `src/` root)
- [ ] `src/index.tsx` exports the component and calls `customElements.define`
- [ ] `package.json` with name `@karinmelissa/ds-{name}`
- [ ] `tsconfig.json` and `tsconfig.build.json` present

### Naming
- [ ] Custom element registered as `ds-{name}` (kebab-case)
- [ ] Component file in PascalCase: `{Name}.tsx`
- [ ] Style file at `src/css/{name}.style.ts` (singular, no trailing "s")
- [ ] Test file as `{Name}.spec.tsx`

### Code
- [ ] All props have `type`, `reflect`, and `value`
- [ ] Tokens named as `--ds-{name}--{property}`
- [ ] Component exported via `c()`: `export const {Name} = c({Name}Component)`
- [ ] Static styles in `.styles = [css\`...\`]`
- [ ] Reactive tokens injected as `<style>{getToken(variant)}</style>` inside `<host>`

### Tests
- [ ] No commented-out test lines
- [ ] Prop values in tests are valid union members (e.g. `"lg"`, not `"large"`)
- [ ] Tests cover: default props, attribute reflection, and at least one reactive update

### Build
- [ ] `pnpm --filter @karinmelissa/ds-{name} build` passes with no errors
- [ ] `pnpm --filter @karinmelissa/ds-{name} test` passes with no errors

---

## 5. Useful commands

```bash
# Build only the new component
pnpm --filter @karinmelissa/ds-{name} build

# Run tests for the new component
pnpm --filter @karinmelissa/ds-{name} test

# Run tests with coverage
pnpm --filter @karinmelissa/ds-{name} test:coverage

# Generate React/Vue/Preact wrappers
pnpm --filter @karinmelissa/ds-{name} build:exports

# Launch Storybook
pnpm run storybook
```

---

## 6. Storybook documentation

Stories live at the **root `stories/` folder**, not inside the package. The structure mirrors the atomic layer:

```
stories/
├── atoms/
│   └── {name}/
│       └── {name}.stories.ts
└── molecules/
    └── {name}/
        └── {name}.stories.ts
```

---

### 6.1 Imports and `define`

`@atomico/storybook`'s `define` reads the component's `.props` object and auto-generates Storybook `args` and `argTypes`. You only need to override controls that require a specific UI (dropdowns, booleans, etc.).

```ts
// stories/atoms/badge/badge.stories.ts
import { define } from "@atomico/storybook";
import { Badge } from "@karinmelissa/ds-badge";
import { html } from "atomico";
import { withActions } from "@storybook/addon-actions/decorator";

const { args, argTypes } = define(Badge, {
  argTypes: {
    variant: {
      control: "select",
      options: ["default", "success", "error", "warning"],
    },
    size: {
      control: "select",
      options: ["sm", "md"],
    },
    label: {
      control: "text",
    },
  },
});
```

**Control type reference:**

| Prop type | Storybook control |
|-----------|-------------------|
| String union (`"a" \| "b"`) | `"select"` + `options: [...]` |
| Plain string | `"text"` |
| Boolean | `"boolean"` |
| Number | `"number"` |
| Object / Array | `"object"` |
| String used as HTML | `"text"` + add to slot args (see 6.3) |

---

### 6.2 Default export (story metadata)

```ts
export default {
  title: "Atoms/Badge",       // "Atoms/" or "Molecules/" — matches the layer
  component: "Badge",
  args,
  argTypes,
  parameters: {
    docs: {
      canvas: { sourceState: "shown" }, // shows the HTML source by default
    },
    layout: "centered",
    actions: {
      handles: ["BadgeClick"],          // list custom events emitted by the component
    },
  },
  decorators: [withActions],
  tags: ["autodocs"],                   // generates the automatic Docs page
};
```

> `tags: ["autodocs"]` is required to get the auto-generated documentation page with the props table.

---

### 6.3 Template function

The Template renders the component as an HTML string using Atomico's `html` tag. Slot content is passed as extra string args (not actual component props) and injected via `innerHTML`.

```ts
const Template = ({
  variant,
  size,
  label,
  slotContent,    // extra slot arg — not a component prop
  ...props
}: typeof Badge.props & {
  slotContent?: string;
}) => html`<ds-badge
  variant=${variant}
  size=${size}
  innerHTML="${label || ""}${slotContent || ""}"
  ${{ ...props }}
></ds-badge>`;
```

**Attribute naming:** Atomico reflects camelCase props as kebab-case HTML attributes.
Use the kebab-case form in the template:
- `closeButton` → `close-button=${closeButton}`
- `helperText` → `helper-text=${helperText}`
- `isOpen` → `is-open=${isOpen}`

---

### 6.4 Playground story

Always the first story. Exposes all controls so the user can interact with every prop:

```ts
export const Playground = Template.bind({});
Playground.args = {
  variant: "default",
  size: "md",
  label: "Badge label",
  slotContent: "",
};
```

---

### 6.5 Variation stories

One named export per meaningful variant or state. Each story pins specific args and leaves the rest at their defaults:

```ts
export const Success = Template.bind({});
Success.args = {
  variant: "success",
  label: "Completed",
};

export const Error = Template.bind({});
Error.args = {
  variant: "error",
  label: "Failed",
};

export const Warning = Template.bind({});
Warning.args = {
  variant: "warning",
  label: "Pending",
};

export const Small = Template.bind({});
Small.args = {
  size: "sm",
  label: "Small badge",
};
```

**What deserves its own story:**
- Each value of a visual `variant` or `state` prop
- Each meaningful `size`
- Interactive states: `disabled`, `loading`, `error`
- Slot combinations: with icon, without icon, with action buttons

---

### 6.6 Slot content in stories

Slots can't be passed as real DOM nodes through Storybook controls, so they are modeled as plain-text args containing HTML strings and injected via `innerHTML`.

**Simple slot (default slot):**
```ts
// In the Template, inject via innerHTML
innerHTML="${textLabel}"

// In the story args
Playground.args = { textLabel: "Click me" };
```

**Named slots:**
```ts
// In the Template
innerHTML="${slotStart || ""}${textLabel || ""}${slotEnd || ""}"

// In the story args
WithIcon.args = {
  textLabel: "With icon",
  slotStart: `<svg slot="start" width="16" height="16">...</svg>`,
};
```

**Complex slot content (molecules):**
```ts
// In the Template
innerHTML="${slotContent || ""}${slotActions || ""}"

// In the story args
WithButtons.args = {
  slotContent: `<div slot="content">Description text here.</div>`,
  slotActions: `<div slot="content-button">
    <ds-button variant="secondary" size="sm">Cancel</ds-button>
    <ds-button variant="primary" size="sm">Confirm</ds-button>
  </div>`,
};
```

---

### 6.7 Documenting custom events

If the component emits custom events, list them in `parameters.actions.handles`. This makes them visible in the Storybook Actions panel.

```ts
parameters: {
  actions: {
    handles: ["BadgeClick", "BadgeDismiss"],
  },
},
```

The event names must match exactly what the component dispatches via `useEvent` or `dispatchEvent`.

---

### 6.8 Story checklist

Before considering the story done:

- [ ] File at `stories/{layer}/{name}/{name}.stories.ts`
- [ ] `title` uses the correct layer prefix: `"Atoms/..."` or `"Molecules/..."`
- [ ] `tags: ["autodocs"]` present on the default export
- [ ] All props have a matching `argTypes` entry with the right control type
- [ ] `Playground` story is the first export and exposes all controls
- [ ] One story per visual variant (`Primary`, `Secondary`, `Success`, `Error`, etc.)
- [ ] One story per interactive state if applicable (`Disabled`, `Loading`)
- [ ] Slot args are typed in the Template signature as `& { slotX?: string }`
- [ ] Custom events listed in `parameters.actions.handles`
- [ ] `pnpm run storybook` shows the component with no console errors

---

## 7. Special cases

### Molecule that imports an atom

If the component is a molecule that needs to use `ds-button` (or any other atom):

1. Add the dependency in `package.json`:
   ```json
   "dependencies": {
     "@karinmelissa/ds-button": "*",
     "atomico": "latest"
   }
   ```

2. Import the component in `src/index.tsx` to ensure it is registered before use:
   ```tsx
   import '@karinmelissa/ds-button';
   ```

3. Use it as an HTML tag directly inside the component's JSX:
   ```tsx
   <ds-button variant="primary">Confirm</ds-button>
   ```

### Component with named slots

When the component accepts content in specific positions (e.g. icon + label):

```tsx
<host shadowDom>
  <slot name="start"></slot>
  <span class="label">
    <slot></slot>
  </span>
  <slot name="end"></slot>
</host>
```

Consumers use them like this:
```html
<ds-badge>
  <svg slot="start">...</svg>
  Label
</ds-badge>
```

### Component with its own hooks

If the component needs local state or side effects, create a dedicated file:

```
src/components/
├── {Name}.tsx
├── {Name}.type.ts
├── {Name}.spec.tsx
└── {name}Hooks.ts
```

Name hooks with the `use` prefix in camelCase: `useBadgeCounter`, `useBadgeVisibility`.
Hooks must be synchronous functions — never `async`.
