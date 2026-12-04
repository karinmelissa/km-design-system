---
name: uikit-create-component
description: >
  Create or extend a component of the @karinmelissa/uikit design system (Atomico Web Components)
  end to end: optional OpenSpec proposal, generator scaffold, implementation, unit tests, Storybook
  stories with play functions, generated docs, contract check and changeset. Use when the user wants
  to add a ds-* component, scaffold an atom or molecule, or turn a design or spec into a component.
  Trigger on: "create a ds-X component", "new atom", "new molecule", "add a badge/tooltip/... to the
  design system", "generate a component", "implement this spec as a component".
---

# uikit-create-component

End-to-end flow for a component of this repository. [AGENTS.md](../../../AGENTS.md) holds the
conventions; [component-creation-guide.md](../../../component-creation-guide.md) explains every file.
Read both before step 2 unless they are already in context.

## 0. Requirements

Get, or derive from the request or design and confirm in one short summary:

- **Name** (kebab-case, without `ds-`) and **level**: atom (no DS dependencies) or molecule
  (composes atoms).
- **Props:** name, type (literal unions for variants), default, reflect.
- **Slots**, **events** (`ds-<verb>` name + typed `detail`), **states** (variants, disabled, loading,
  error, empty), **accessibility** (role, keyboard, accessible name).
- **Tokens:** which v2 semantic roles each visual property uses.

Check that it does not exist yet: `/component-docs` (Storybook) or [llms.txt](../../../llms.txt).
Reuse existing atoms inside molecules instead of rebuilding them.

**Large or cross-cutting work** (several components, a token change, a breaking API change): write
an OpenSpec proposal first with `/opsx:propose` (the project context is in `openspec/config.yaml`)
and implement its tasks with `/opsx:apply`. A single new component can skip it.

## 1. Storybook skills first

Invoke `/component-docs` and `/write-stories` before editing any file (AGENTS.md, Storybook
section). Their output plus section 6 of the guide are the story rules.

## 2. Scaffold

```bash
pnpm run new:component <name> --level <atoms|molecules> --description "<one sentence: what it is and its main events>"
pnpm install
```

The description ends up in `llms.txt`: make it useful to someone choosing a component. The
generator creates the package, the shared configs, the component, the types, the styles, the spec, the
README, the story and a changeset, and adds the root dependency. Never create these files by hand.

## 3. Implement

Replace the placeholders in `packages/<level>/ds-<name>/src/`:

- `components/<Name>.type.ts`: the props of step 0 (`{ type, reflect, value }`, every `value` a function: `value: (): boolean => false`).
- `components/<Name>.tsx`: markup in `<host shadowDom>`, roles/aria/keyboard, events with
  `useEvent('ds-<verb>', { bubbles: true, composed: true })`; export with `c(<Name>View, { props, styles })` (`form: true` for a form field).
- `css/<name>.style.ts`: `--ds-<name>--*` tokens pointing at `--ds-color-*` roles, variants
  via `:host([variant='…'])`.
  Only roles (list in `packages/ds-tokens/roles.js`), each with the theme1 light value as
  fallback (`var(--ds-color-action, #17559B)`); no palette step, no bare hex: the contract fails.
- Icons: `<ds-icon name="…">` with a `"@karinmelissa/ds-icon": "workspace:^"` dependency and
  `import '@karinmelissa/ds-icon'` in `src/index.tsx`; never an inline SVG icon.
- Molecule: add `"@karinmelissa/ds-<atom>": "workspace:*"` and `import '@karinmelissa/ds-<atom>'`
  in `src/index.tsx`.

## 4. Unit tests

Extend `components/<Name>.spec.tsx`: default props, attribute reflection, a reactive update,
every event (dispatch + detail), keyboard. Run:

```bash
pnpm --filter @karinmelissa/ds-<name> build
pnpm --filter @karinmelissa/ds-<name> test:coverage   # 70% thresholds
```

## 5. Stories

Edit `stories/<level>/<name>/<name>.stories.ts` (CSF3): one story per state, every event as a `fn()`
arg bound as `onds-<verb>=${props.onDsVerb}`, `html` from `@karinmelissa/config/html`, `play` functions
with `shadowOf()`/`part()` from `stories/shadow.ts` for every interaction.

## 6. Docs and gates

```bash
pnpm run build-all          # also regenerates custom-elements.json
pnpm run docs               # README API section + llms.txt (commit them)
pnpm run test:stories       # render + play + axe in Chrome
pnpm run check:components
pnpm run check:tokens       # every var(--x) the component reads exists
pnpm run lint && pnpm run typecheck
```

Fix the component, not the test, when axe or a play function fails. If a failure is real but out of
scope, say so and add it to "Known debt" in AGENTS.md instead of hiding it.

## 7. Wrap up

- Edit the generated `.changeset/new-ds-<name>.md` so it describes the component (minor bump).
- Tell the user: "Use the /ui-review skill to see the changed components in Storybook".
- Commit on a branch (`feat/ds-<name>`) and open the PR only when the user asks.
