# Component Creation Guide — @karinmelissa/uikit

Step-by-step reference for adding a new component to the monorepo. Each section covers what to create, what to put in it, and why.

> **Reference components:** `ds-checkbox` (atom) and `ds-alert` (molecule). Use them as your model when in doubt.

## Quick start: use the generator

```bash
pnpm run new:component badge --level atoms --description "Small status label"
pnpm install                               # links the new workspace package
pnpm --filter @karinmelissa/ds-badge build
pnpm --filter @karinmelissa/ds-badge test:coverage
pnpm run cem && pnpm run docs             # manifest + README API section + llms.txt
pnpm run test:stories                      # story tests in Chrome with axe
pnpm run check:components                  # the component contract CI enforces
pnpm run check:tokens                      # every var(--x) the component reads exists
```

With an AI agent, ask for the component instead: the `uikit-create-component` skill
(`.claude/skills/`) runs this whole flow, from an optional OpenSpec proposal to the PR.

`scripts/create-component.mjs` creates everything described below: the package
(`package.json` with the dependency versions of `ds-checkbox`, shared configs), the
component, its prop types, styles that use the v2 semantic tokens, a spec, a README,
the story and a changeset. The generated component passes every CI gate as is;
replace its placeholder props, markup and tokens with the real design. The rest of
this guide explains each file.

---

## 0. Before you start

Answer these questions before creating any files:

| Question                             | Guidance                                                                                                |
| ------------------------------------ | ------------------------------------------------------------------------------------------------------- |
| Which layer does it belong to?       | **atom** if it has no dependency on other DS components. **molecule** if it composes one or more atoms. |
| What will it be named?               | Always `ds-{name}` in kebab-case. E.g. `ds-badge`, `ds-tooltip`                                         |
| What props does it need?             | List types, default values, and whether each should reflect as an HTML attribute (`reflect: true`)      |
| Does it consume design tokens?       | If it uses system colors or spacing, define tokens in `{name}.style.ts`                                 |
| Does it import another DS component? | Only allowed in molecules. Add the dependency in `package.json`                                         |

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

`pnpm run new:component` writes it for you, copying versions from `ds-checkbox`. For reference:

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
    "build:exports": "exports \"lib/**/*\" \"types/**/*\"",
    "build": "pnpm run build:types && pnpm run build:compile && pnpm run build:exports",
    "test": "vitest run",
    "test:watch": "vitest",
    "test:coverage": "vitest run --coverage",
    "typecheck": "tsc -p tsconfig.build.json --noEmit --emitDeclarationOnly false"
  },
  "dependencies": {
    "atomico": "catalog:"
  },
  "devDependencies": {
    "@atomico/exports": "catalog:",
    "@atomico/tsconfig": "catalog:",
    "@atomico/vite": "catalog:",
    "@karinmelissa/config": "workspace:*",
    "@vitest/coverage-v8": "catalog:",
    "typescript": "catalog:",
    "vite": "catalog:",
    "vitest": "catalog:"
  },
  "exports": {
    ".": {
      "types": "./types/index.d.ts",
      "default": "./lib/index.js"
    },
    "./custom-elements.json": "./custom-elements.json",
    "./jsx": {
      "types": "./types/jsx.d.ts"
    }
  },
  "types": "types/index.d.ts"
}
```

`exports` is written by the build (`@atomico/exports`, then `scripts/prune-exports.cjs`, which
keeps only `.`, `./custom-elements.json` and `./jsx`: internal files are not public API). There are **no framework wrappers**: React 19, Vue and Preact render the custom
element directly, and `./jsx` gives React its typed props and `on<ds-event>` handlers.

> For a **molecule** that imports another DS component (e.g. `ds-button`), add it to `dependencies`:
>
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
// vitest.config.ts (browser mode in Chrome, coverage thresholds of 70%)
export { default } from "@karinmelissa/config/vitest.config.js";
```

`@karinmelissa/config` is already in the `devDependencies` above (`workspace:*`).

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
    value: (): string => "",
  },
  variant: {
    type: String,
    reflect: true,
    value: (): "default" | "success" | "error" | "warning" => "default",
  },
  size: {
    type: String,
    reflect: true,
    value: (): "sm" | "md" => "md",
  },
};
```

**Prop rules:**

- `reflect: true` → syncs the prop as an HTML attribute. Always use it, except for objects and arrays.
- `value` is **always a function** (`value: (): boolean => false`). Atomico 2 calls it to get the
  default; a literal (`value: false`, `value: ''`) is ignored and the prop starts `undefined`.
- The return type of `value` is the prop's type: write unions there (`(): 'sm' | 'md' => 'md'`).
  For a union without a default, use `type: type<'a' | 'b'>(String)` (`type` from `atomico`).
- A callback prop is `callback<() => void>()`; an event is **not** a prop (see `useEvent` below).

---

### `src/css/{name}.style.ts`

Defines the component's CSS tokens. The pattern is a function that receives the active variant and returns a CSS string with custom properties.

```ts
// src/css/badge.style.ts
export const getToken = (variant: string) => {
  const baseTokens = `
    :host {
      --ds-badge--background: var(--ds-color-surface-band, #ECE6DA);
      --ds-badge--color: var(--ds-color-text-primary, #17181C);
      --ds-badge--border-radius: var(--ds-radius-badge, 0);
    }
  `;

  const tokens: Record<string, string> = {
    success: `
      ${baseTokens}
      :host {
        --ds-badge--background: var(--ds-color-success-subtle, #E7EAD8);
        --ds-badge--color: var(--ds-color-success, #4F5A2E);
      }
    `,
    error: `
      ${baseTokens}
      :host {
        --ds-badge--background: var(--ds-color-error-subtle, #F6E3DC);
        --ds-badge--color: var(--ds-color-error, #9C3B26);
      }
    `,
  };

  return tokens[variant] ?? baseTokens;
};
```

**Custom property naming convention:** `--ds-{name}--{property}` (e.g. `--ds-badge--background`). Point colours at roles (`--ds-color-*`), radii and borders at the shape tokens (`--ds-radius-*`, `--ds-border-width`) and text at the text styles (`--ds-type-*`), never at the global scales, with the Terminal light value as fallback.

---

### `src/components/{Name}.tsx`

The main component. Atomico 2 pattern: a view typed with `InferProps`, and `c(view, { props, styles })`.

```tsx
// src/components/Badge.tsx
import { c, css, useEvent, type InferProps } from "atomico";
import { BadgeT } from "./Badge.type";
import { getToken } from "../css/badge.style";

export type BadgeDismissDetail = { label: string };

function BadgeView({ variant, size, label }: InferProps<typeof BadgeT>) {
  // events: ds-<verb>, bubbling and composed, with a typed detail (it ends up in ./jsx)
  const dispatchDismiss = useEvent<BadgeDismissDetail>("ds-dismiss", {
    bubbles: true,
    composed: true,
  });
  return (
    <host shadowDom>
      <style>{getToken(variant ?? "default")}</style>
      <span class={`badge badge--${size}`}>
        <slot>{label}</slot>
        <button
          type="button"
          aria-label="Dismiss"
          onclick={() => dispatchDismiss({ label: label ?? "" })}
        >
          ×
        </button>
      </span>
    </host>
  );
}

const badgeStyles = [
  css`
    :host {
      display: inline-flex;
    }

    .badge {
      background: var(--ds-badge--background);
      color: var(--ds-badge--color);
      border-radius: var(--ds-badge--border-radius);
      font-family: var(--ds-type-label-family, inherit);
      font-size: var(--ds-type-label-size);
      letter-spacing: var(--ds-type-label-tracking);
      line-height: 1;
    }

    .badge--sm {
      padding: 2px 8px;
      font-size: 12px;
    }
    .badge--md {
      padding: 4px 12px;
      font-size: 14px;
    }
  `,
];

export const Badge = c(BadgeView, { props: BadgeT, styles: badgeStyles });
```

**Component rules:**

- Always use `<host shadowDom>` as the root — it enables the shadow DOM.
- Inject `<style>{getToken(variant)}</style>` inside the host so reactive tokens re-evaluate on every render.
- Static styles go in the `styles` of the config: `c(View, { props, styles: [css`...`] })`.
  `View.props = …` / `View.styles = …` are Atomico 1 and are ignored (the contract check fails on them).
- Use `<slot>` for projected content. Use `name="start"` / `name="end"` for named slots.
- Events are `useEvent('ds-<verb>', { bubbles: true, composed: true })` with a typed detail.
- A form field adds `form: true` to the config and uses `useInternals` (`setFormValue`,
  `setValidity`), `useFormReset` and `useFormDisabled`; copy `ds-checkbox/src/components/form.ts`,
  which also exposes `form`, `validity`, `checkValidity()`… on the element.

---

### `src/index.tsx`

The package barrel. Exports the component and registers the custom element.

```tsx
// src/index.tsx
import { Badge } from "./components/Badge";
export { Badge } from "./components/Badge";

customElements.define("ds-badge", Badge);
```

> The custom element name **must match** the package name (`ds-{name}`).

---

### `src/components/{Name}.spec.tsx`

Tests run with Vitest in a real Chrome (browser mode, shared config in `packages/config`), so
Shadow DOM, focus, `<dialog>` and computed styles behave as for users. Use `html` and `fixture`
from `packages/config` (Atomico 2.2.0 has no `html`, and its `atomico/test-dom` fixture renders
nothing because its `h` drops positional children):

```tsx
// src/components/Badge.spec.tsx
import { html } from "@karinmelissa/config/html";
import { fixture } from "@karinmelissa/config/test-dom";
import { Badge } from "../index";
import { describe, test, expect } from "vitest";

describe("Badge", () => {
  test("renders with default props", async () => {
    const el = await fixture(html`<${Badge}></${Badge}>`);
    await el.mounted;

    expect(el).to.have.property("variant").to.equal("default");
    expect(el).to.have.property("size").to.equal("md");
  });

  test("reflects variant as attribute", async () => {
    const el = await fixture(html`<${Badge} variant="success" />`);
    await el.updated;

    expect(el).to.have.property("variant").to.equal("success");
  });

  test("updates variant prop reactively", async () => {
    const el = await fixture(html`<${Badge} variant="default" />`);
    await el.updated;

    el.variant = "error";
    await el.updated;

    expect(el).to.have.property("variant").to.equal("error");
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

- [ ] All props have `type`, `reflect`, and a `value` **function**
- [ ] Tokens named as `--ds-{name}--{property}`
- [ ] Component exported via `c()`: `export const {Name} = c({Name}View, { props, styles })`
- [ ] Events named `ds-<verb>`, `bubbles` and `composed`, with a typed detail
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

# Manifest, React JSX types (./jsx) and their compile check
pnpm run cem && pnpm run jsx-types && pnpm run check:jsx-types

# Launch Storybook
pnpm run storybook
```

---

## 6. Storybook documentation

Stories live at the **root `stories/` folder**, not inside the package, at
`stories/{layer}/{name}/{name}.stories.ts`. They are **CSF3** (object stories with a
shared `render`), run as tests in Chrome with axe (`pnpm run test:stories`), and are
what agents read through `npx storybook tools docs` and the Storybook MCP server.
The generator writes a working story file; this section explains how to extend it.

> For AI agents: invoke `/component-docs` and `/write-stories` before writing stories
> (see [AGENTS.md](AGENTS.md)). The project-specific rules below take precedence where
> they differ (Shadow DOM queries, explicit `title`).

### 6.1 Meta: `define`, `component` and `render`

```ts
// stories/atoms/badge/badge.stories.ts
import { define } from "../../define";
import { Badge } from "@karinmelissa/ds-badge";
import { html } from "@karinmelissa/config/html";
import { expect, fn, waitFor } from "storybook/test";
import { part, shadowOf } from "../../shadow";

// define() gives the default args from the props (controls come from custom-elements.json); override only the controls
const { args, argTypes } = define(Badge, {
  argTypes: {
    variant: { control: "select", options: ["default", "success", "error"] },
    label: { control: "text", description: "Default slot content" }, // not a prop: slot
  },
});

type BadgeArgs = typeof Badge.props & { label: string; onDsDismiss: () => void };

export default {
  title: "Atoms/Badge", // explicit, so the sidebar groups stay "Atoms"/"Molecules"
  component: "ds-badge", // the TAG NAME: links the stories to custom-elements.json
  args: { ...args, label: "New", onDsDismiss: fn() },
  argTypes,
  render: (props: BadgeArgs) =>
    html`<ds-badge variant=${props.variant} onds-dismiss=${props.onDsDismiss}
      >${props.label}</ds-badge
    >`,
  parameters: { docs: { canvas: { sourceState: "shown" } }, layout: "centered" },
  tags: ["autodocs"],
};
```

- **`component` is the tag name** (`'ds-badge'`), not the class: Storybook reads the
  props, events, slots and CSS custom properties from the manifest with it.
- **Props by property name** in `render` (`helperText=${...}`): Atomico's `html` sets
  the property, so no kebab-case conversion is needed.
- **Slots are real markup** in `render` (`<svg slot="icon">`), never `innerHTML` strings.
  Model them with a text or boolean arg (`label`, `withIcon`).
- **Events are `fn()` args** bound as `on<event-name>=${props.onX}`. Atomico keeps the
  name as written, so `onds-dismiss` listens to `ds-dismiss`. The calls show in the Actions
  panel and play functions can assert them. No `withActions` decorator.
- Write `render` with `props.x`, not destructuring with `...rest`: the docs snippet
  shown to people and agents is generated from it.

### 6.2 One story per state

```ts
export const Playground = {}; // first, default args

export const Success = { args: { variant: "success", label: "Paid" } };

export const ErrorState = { name: "Error", args: { variant: "error", label: "Failed" } };
```

One story per reachable state: each `variant`/`state` value, sizes, `disabled`,
`loading`, empty and slot combinations. Never export a story named after a global
(`Error`): export `ErrorState` with `name: 'Error'`.

### 6.3 Play functions (Shadow DOM)

Interactive states get a `play` function that drives the component and asserts the
visible result. The `canvas` queries of Testing Library **do not cross shadow
boundaries**, so use the helpers of [`stories/shadow.ts`](stories/shadow.ts):

```ts
export const Dismissible = {
  args: { dismissible: true },
  play: async ({ args, canvasElement, userEvent }) => {
    const { host, root } = await shadowOf(canvasElement, "ds-badge"); // waits for render
    await userEvent.click(part(root, "button.dismiss"));
    await waitFor(() => expect(host).not.toBeVisible());
    await expect(args.onDsDismiss).toHaveBeenCalledTimes(1);
  },
};
```

- Re-renders are async: wrap assertions that follow an interaction in `waitFor`.
- Disabled: assert `toBeDisabled()` (native elements) or `aria-disabled` (custom roles)
  instead of clicking.
- `userEvent` events are synthetic: they do not trigger browser defaults such as the
  `cancel` of a `<dialog>` on Escape. Cover those in the unit spec.
- Accessibility violations fail the story (`a11y.test: 'error'`): fix the component,
  or give the story the props a real consumer must pass (e.g. `ariaLabel`).

### 6.4 Story checklist

- [ ] File at `stories/{layer}/{name}/{name}.stories.ts`, CSF3
- [ ] `title` with the layer prefix, `component: 'ds-{name}'`, `tags: ['autodocs']`
- [ ] Every custom event is an `fn()` arg bound in `render`
- [ ] One story per state; `Playground` first
- [ ] At least one `play` function (checked by `pnpm run check:components`)
- [ ] `pnpm run test:stories` passes (render + play + axe)

---

## 7. Special cases

### Molecule that imports an atom

If the component is a molecule that needs to use `ds-button` (or any other atom):

1. Add the dependency in `package.json`:

   ```json
   "dependencies": {
     "@karinmelissa/ds-button": "workspace:*",
     "atomico": "catalog:"
   }
   ```

2. Import the component in `src/index.tsx` to ensure it is registered before use:

   ```tsx
   import "@karinmelissa/ds-button";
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
