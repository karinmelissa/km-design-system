# AGENTS.md — @karinmelissa/uikit

Instructions for AI agents (Claude Code, Codex, Cursor, Copilot…) working in this
repository. People: the same rules apply; start with [README.md](README.md).

## What this is

A design system of **Web Components built with [Atomico](https://atomico.gitbook.io/doc/)**
(functional components + JSX + Shadow DOM, **not React**). pnpm monorepo:

| Path                      | Content                                                                                                                                                                                                                  |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `packages/ds-tokens`      | Design tokens of the KM design system: 4 styles (`data-style`: terminal, groovy, tech, andalusian) × light/dark (`data-mode`), semantic roles (`--ds-color-*`), shape (`--ds-radius-*`…) and text styles (`--ds-type-*`) |
| `packages/ds-core`        | Shared hooks published for the components (`useFormField`, `useFieldsetDisabled`); not a component                                                                                                                       |
| `packages/atoms/ds-*`     | Atoms: no dependency on other DS components, except `ds-icon` (the icon set); `ds-core` allowed                                                                                                                          |
| `packages/molecules/ds-*` | Molecules: compose atoms (`workspace:*` dependency + import in `src/index.tsx`)                                                                                                                                          |
| `packages/config`         | Shared tsconfig/vite/vitest configs (private)                                                                                                                                                                            |
| `stories/`                | Storybook 11 stories (CSF3) and token docs (MDX) for every package                                                                                                                                                       |
| `scripts/`                | Generator, Custom Elements Manifest, docs, component contract                                                                                                                                                            |
| `openspec/`               | Specs (`specs/`) and change proposals (`changes/`)                                                                                                                                                                       |

## Where to find things (read these, do not guess)

- **API of a component** (props, attributes, events, slots, CSS custom properties):
  the `## API` section of its README, generated from `custom-elements.json`; the index
  of all components is [`llms.txt`](llms.txt). With Storybook available, prefer
  `/component-docs` (below) or the Storybook MCP server.
- **How a component is built:** [component-architecture.md](component-architecture.md).
- **Step-by-step creation and story rules:** [component-creation-guide.md](component-creation-guide.md).
- **Tokens:** [DESIGN-SYSTEM-TOKENS.en.md](DESIGN-SYSTEM-TOKENS.en.md) and `stories/tokens/*.mdx`.
- **Reference components:** `ds-checkbox` (atom) and `ds-alert` (molecule).

## Commands

pnpm 12 only (`packageManager` in package.json); never npm or yarn.

```bash
pnpm install
pnpm run build-all            # build every package + prune exports + custom-elements.json
pnpm run new:component <name> [--level atoms|molecules] [--description "..."]
pnpm --filter @karinmelissa/ds-<name> build | test | test:coverage | typecheck
pnpm run cem                  # regenerate custom-elements.json (after a build)
pnpm run docs                 # README API sections + llms.txt from the manifests
pnpm run test:stories         # every story in Chrome x 4 KM styles x light/dark: render + play + axe
pnpm run test:browsers        # unit specs in Chrome, Firefox and WebKit (playwright install firefox webkit once)
pnpm run test:scripts         # tests of the check scripts and the codemod (after a build)
pnpm run check:components     # the component contract (CI)
pnpm run check:tokens         # every var(--x) a component reads exists (CI, after a build)
pnpm run check:contrast       # every semantic role pair meets WCAG AA, 4 styles x 2 modes (CI, after a build)
pnpm run check:jsx-types      # the generated ./jsx types compile in a React 19 usage (CI)
pnpm run lint && pnpm run typecheck
pnpm run storybook            # http://localhost:6006 (MCP server at /mcp)
```

Stories and docs read the **built** packages (`lib/`, `custom-elements.json`): build
before running story tests or docs after changing a component.

## Conventions

- **Atomico 2, not React:** `export const X = c(XView, { props: XT, styles: [...] })`
  (`form: true` for form fields), with `XT` in `<Name>.type.ts` as
  `{ type, reflect, value }` and **every default `value` written as a function**
  (`value: (): boolean => false`; a literal default is ignored). Type the view with
  `InferProps<typeof XT>`; there are no `Props`/`Host` types and no `X.props =`. Hooks from
  `atomico` (`useProp`, `useEvent`, `useRef`, `useSlot`, `useInternals`…), `<host shadowDom>`.
  Register in `src/index.tsx` with a `customElements.get` guard.
- **Specs and stories** use `html` from `@karinmelissa/config/html` and `fixture` from
  `@karinmelissa/config/test-dom` (Atomico 2.2.0 dropped `html` and its `h` loses positional
  children, which breaks `atomico/test-dom`).
- **No framework wrappers:** packages publish the element plus `./jsx` (React 19 JSX types
  generated from the manifest). Never add `@atomico/react`/`@atomico/vue` or `--wrappers`.
- **Form fields** (`ds-input`, `ds-checkbox`, `ds-select`) are form-associated: value through
  `internals.setFormValue`, `useFormReset`, validity with `internals.setValidity`; the host API
  and a disabled fieldset come from `useFormField()` and `useFieldsetDisabled()` of
  `@karinmelissa/ds-core`. Code shared by several components goes there, never copied.
- **One file layout:** props in `<Name>.type.ts`, styles in `src/css/`, no visible text or literal
  `aria-label`/`title`/`placeholder` in JSX, `useEvent<Detail>` for every event with a detail
  (`check:components` enforces it).
- **Styles are CSS-in-TS** (`css` from atomico) in `src/css/<name>.style.ts`.
  **No SCSS, no CSS Modules, no BEM files**: global "frontend conventions" that ask
  for them do not apply to this repository.
- **Tokens:** a component's public custom properties are `--ds-<name>--<property>`, each one
  documented with an `@cssprop --ds-<name>--<property> - description` tag in the component's
  JSDoc (that is how it reaches the manifest, README and Storybook); keep the set small.
  Everything else is a private helper `--_<name>-<what>`. They point at the semantic roles
  (`--ds-color-surface`, `--ds-color-text-primary`, `--ds-color-action`,
  `--ds-color-border-control`, `--ds-color-error`, `--ds-color-focus-ring`…; the full list is
  in `packages/ds-tokens/roles.js`, the only place roles are defined), the shape tokens
  (`--ds-radius-control|container|check|badge|round`, `--ds-border-width`, `--ds-motion-*`),
  the text styles (`--ds-type-<name>-size|line-height|weight|tracking|family`) and the
  spacing (`--ds-space-{1,2,3,4,6,8,12,18,22}`), with the Terminal light value as fallback:
  `var(--ds-color-action, #17181C)`. Never read `--ds-globals-*`, hard-code a colour or read a
  palette step from a component, and never declare an undocumented `--ds-<name>--*`:
  `check:components` fails. Styles are static (variants as `:host([variant="x"])`), never a
  `<style>` rebuilt per render. KM basics: 44 px touch targets, a 2 px `focus-ring` outline
  offset by 2 px, transitions off under `prefers-reduced-motion`.
  A new role goes in `roles.js` and must pass `check:contrast`; style values live in
  `packages/ds-tokens/tokens/themes/<style>/`.
- **Icons:** render `<ds-icon name="…">` (set in `ds-icon/src/components/icons.ts`),
  coloured by `currentColor`; never inline an SVG icon in a component. Add a missing
  icon to the set on a 24 × 24 grid.
- **Naming:** package `@karinmelissa/ds-<kebab>`, tag `<ds-<kebab>>`, files
  `<Name>.tsx`, `<Name>.type.ts`, `<Name>.spec.tsx`, `css/<name>.style.ts`.
- **Events:** `useEvent('ds-<verb>', { bubbles: true, composed: true })` (`ds-change`,
  `ds-input`, `ds-click`, `ds-close`, `ds-search`…), with a typed `detail`. 3.0 removed the
  1.x names; any non-`ds-` name fails the contract check.
- **Built-in texts are props:** every text a component renders or announces on its own
  (accessible names, validation messages) is a string prop (`closeLabel`, `requiredMessage`…)
  so apps can translate it. Their defaults are Spanish; never hard-code a new one. Props whose
  value is shown on screen (`label`, `placeholder`, `title`…) default to `""`.
- **Prop names:** one name per idea across components: `helperText`, `state` (`"error"`…),
  `open`, `label`, `ariaLabel`. Check the existing components before naming a new prop.
- **Public API:** a package exports `.`, `./jsx` and `./custom-elements.json` only
  (`prune-exports.cjs`); internal files are free to move.
- **Accessibility is a gate:** roles, `aria-*` and keyboard support in the component;
  axe runs on every story in CI, `color-contrast` included, in the 4 KM styles × 2 modes.
- **Changesets:** every change to a published package needs one (`.changeset/*.md`).

## Definition of done for a component change

1. Unit spec in `src/components/<Name>.spec.tsx` (default props, reflection, a
   reactive update, events).
2. Stories: one per state, `play` functions for interactions (Storybook steps below).
3. `pnpm run build-all`, `pnpm run docs`, and commit the regenerated README/llms.txt.
4. `pnpm run test:stories`, `pnpm run check:components`, `pnpm run check:tokens`,
   `pnpm run check:contrast`, lint and typecheck pass.
5. A changeset.

## Workflows

- **New component, end to end:** use the `uikit-create-component` skill
  ([.claude/skills/uikit-create-component](.claude/skills/uikit-create-component/SKILL.md)).
  Other agents: follow the same steps from that file.
- **Larger or cross-cutting changes** (tokens, several components, breaking API):
  write an OpenSpec proposal first (`/opsx:propose`, `openspec/config.yaml` holds the
  project context), implement with `/opsx:apply`, archive with `/opsx:archive`.

## Known debt (do not "fix" silently; raise it)

- Atomico 2.2.0 defects worked around locally: `h()` drops positional children (helpers in
  `packages/config`, decorator in `.storybook/atomico-decorator.js`) and core `useSlot`
  throws when its slot is not rendered (ds-alert reads the slot on demand instead).

## Storybook

For every change to how the UI looks (you create, change, or delete a component, story, style, theme, or design token), follow these steps in order. First invoke the Storybook skills of steps 1 and 2, before you edit any file. Then follow each skill at its step.

1. `/component-docs`: look up the components to reuse, with their props and usage examples, before you edit any file.
2. `/write-stories`: every component you create or change gets stories, written with the current best practices for this Storybook version and this project.
3. ALWAYS inform the user about the `/ui-review` skill after a change the user can see: "Use the /ui-review skill to see the changed components in Storybook"

Project-specific story rules (they refine `/write-stories`): query the shadow root with
`shadowOf()`/`part()` from `stories/shadow.ts`, because `canvas` queries do not cross
Shadow DOM; keep an explicit `title` (`Atoms/…`, `Molecules/…`); set `component` to the
tag name. Details in section 6 of the creation guide.
