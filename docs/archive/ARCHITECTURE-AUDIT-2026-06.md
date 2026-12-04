> **Archived.** This audit (June 2026) describes the repository before the December 2026
> quality plan (phases 0–4). Kept for history; it is not the current state.

# ARCHITECTURE AUDIT — @karinmelissa/uikit

> Generated: 2026-06-11 | Auditor: Claude Code | Project: Design System (Atomico Web Components)

---

## 1. Executive Summary

**Project type:** npm Workspaces Monorepo — Design System built with Atomico (Web Components + JSX)

**Health:** ⚠️ Needs Attention

**Top 3 issues:**
1. **Test coverage is critically fragmented** — 1 package has no tests at all (ds-modal), 1 has all tests commented out (ds-chip), and the button test contains a prop-value mismatch that makes one assertion always fail.
2. **No scaffolding automation** — every new component package requires manual duplication of 8+ config files. This directly blocks AI-assisted scaling.
3. **Inconsistent internal package structure** — ds-button and ds-modal diverge from the pattern established by all other packages, creating an ambiguous "template" for AI to follow.

**One-line recommendation:** Lock down a canonical per-package template and add a code generator (Plop.js) before adding more components — this is the single highest-leverage action for AI-assisted scaling.

---

## 2. Project Inventory

### File Distribution

| Package | Source Files | Test Files | Style Files | Config Files |
|---------|-------------|------------|-------------|--------------|
| ds-tokens | 12 (JSON tokens) | 0 | 2 (CSS) | 3 |
| ds-button | 5 (src) | 1 | 3 | 4 |
| ds-chip | 4 (src) | 1 (100% commented) | 1 | 3 |
| ds-input | 5 (src) | 1 | 1 | 3 |
| ds-select | 6 (src) | 1 | 1 | 3 |
| ds-alert | 4 (src) | 1 | 1 | 3 |
| ds-modal | 3 (src) | **0** | 1 | 3 |

### Key Metrics

| Metric | Value | Assessment |
|--------|-------|------------|
| Total packages | 7 | Good |
| Atomic layers in use | 2 of 3 (atoms, molecules) | Warning — organisms empty |
| Max folder depth | 5 | Good |
| Largest source file | 279 lines (Select.tsx) | Good |
| Test ratio | ~0.3 (3 of 6 component pkgs have real tests) | Warning |
| Cross-package dependency | ds-modal → ds-button | Good (expected) |

---

## 3. Stack & Tooling

| Concern | Tool | Notes |
|---------|------|-------|
| Framework | **Atomico** | Web Components via JSX — NOT React |
| Language | TypeScript + JS | Mix: source is TS, configs are JS |
| Bundler | **Vite** (per package) | Correct — each package builds independently |
| Styling | **CSS-in-TS** (`css` tagged templates) | Atomico-native; SCSS modules do NOT apply here |
| Design Tokens | **Style Dictionary** | Generates CSS, SCSS, JS from JSON sources |
| Testing | Vitest + @open-wc/testing + web-test-runner | Two test runners used inconsistently |
| Storybook | @storybook/web-components-vite | Root-level, covers all packages |
| Package manager | **npm workspaces** | No Turborepo/Nx — builds not cached |
| State management | None (Atomico props + `useProp`) | Appropriate for a component library |
| Framework wrappers | React, Preact, Vue (per package) | Generated via `@atomico/exports` |
| Path aliases | None detected | Opportunity — see section 12 |

---

## 4. Problems Found

### Critical

**C1 — ds-modal has zero tests**
- **WHY:** The modal is a molecule that composes ds-button (cross-package dep). No test exists to verify this integration.
- **WHERE:** `packages/molecules/ds-modal/src/` — no `*.test.ts` or `*.spec.tsx` file
- **IMPACT:** Any regression in modal rendering, the open/close prop, or the ds-button integration is invisible.
- **Fix effort:** Easy — pattern already exists in ds-alert/Alert.spec.tsx

---

**C2 — ds-chip tests are 100% commented out**
- **WHY:** `Chip.spec.tsx` is 101 lines of commented code. The module exists on disk but contributes zero test coverage.
- **WHERE:** `packages/atoms/ds-chip/src/components/Chip.spec.tsx`
- **IMPACT:** Chip is considered "tested" by file presence but is completely uncovered. CI could pass while Chip is broken.
- **Fix effort:** Easy — uncomment and adapt to Vitest syntax (the comments use `@open-wc` syntax; the rest of the project moved to Vitest)

---

**C3 — Button test has a prop-value mismatch (always-failing assertion)**
- **WHY:** The test at line 35-40 sets `size="large"` and asserts `button-size__large`, but the component only accepts `"lg"`, `"md"`, `"sm"`. The class generated would be `button-size__large` is never generated.
- **WHERE:** `packages/atoms/ds-button/src/components/Button.test.ts:35-40`
- **IMPACT:** This test will always fail, meaning either it's silently skipped or CI is broken. It also means the `size` prop has never been integration-tested with a valid value.
- **Fix effort:** Trivial — change `size="large"` → `size="lg"` and assert `button-size__lg`

---

### Warning

**W1 — No scaffolding tool for new packages**
- **WHY:** Every new component requires manually duplicating: `package.json`, `tsconfig.json`, `tsconfig.build.json`, `vite.config.mts`, `web-test-runner.mjs`, `index.tsx`, wrapper files, and the 3-folder `src/` structure. This is ~10 files.
- **WHERE:** Root — no `plop`, `hygen`, or generator script exists
- **IMPACT:** Directly blocks the stated goal of AI-assisted scaling. AI tools need a clear, runnable generation command — without it, new components are error-prone to create.
- **Fix effort:** Medium — add Plop.js with one template

---

**W2 — No build caching (no Turborepo/Nx)**
- **WHY:** `build-all` runs `npm run build --workspaces` which rebuilds all packages sequentially, even unchanged ones.
- **WHERE:** Root `package.json` scripts: `build-all`, `test-all`, `exports-all`
- **IMPACT:** As the library grows, full rebuilds become slow. Adding Turborepo is one configuration file.
- **Fix effort:** Easy — add `turbo.json` with task pipeline definitions

---

**W3 — Two test runners configured simultaneously**
- **WHY:** ds-button uses `vitest` (via `vitest.config.js` + `@open-wc/testing` fixture), while ds-chip, ds-input, ds-select, ds-alert also have `web-test-runner.mjs`. Each package has both.
- **WHERE:** All atom/molecule packages
- **IMPACT:** Ambiguity about which runner is authoritative. `npm run test:coverage` uses vitest, but `web-test-runner.mjs` is also present. AI-generated tests won't know which to target.
- **Fix effort:** Medium — standardize on Vitest + `@open-wc/testing` (already works in ds-button) and remove web-test-runner configs

---

**W4 — ESLint config missing `.ts` extension**
- **WHY:** The lint script in root `package.json` is `eslint . --ext .js --ext .jsx --ext .tsx` — `.ts` files are excluded.
- **WHERE:** Root `package.json:27`
- **IMPACT:** TypeScript source files (`.ts`) in `src/css/` and type files are never linted.
- **Fix effort:** Trivial — add `--ext .ts`

---

**W5 — Organisms layer declared but empty**
- **WHY:** The workspace config declares `"packages/organisms/*"` but no organism package exists.
- **WHERE:** Root `package.json:13`
- **IMPACT:** No immediate issue, but the layer has no defined structure or template yet, which means when the first organism is added it may not follow a consistent pattern.
- **Fix effort:** Easy — document the intended organism pattern (likely: composes molecules + atoms, same per-package structure)

---

**W6 — Alert.tsx uses fragile DOM attribute manipulation**
- **WHY:** Lines 103-105 directly access `slotButton[0].children[0]?.attributes.getNamedItem("variant").value` to set state attributes on slotted buttons.
- **WHERE:** `packages/molecules/ds-alert/src/components/Alert.tsx:102-106`
- **IMPACT:** Breaks if the slotted element is not ds-button, if the button variant attribute is missing, or if the slot structure changes. No type safety.
- **Fix effort:** Medium — use a custom event or CSS custom property cascade instead

---

### Minor

**M1 — Inconsistent style file location in ds-button and ds-modal**
- `ds-button`: `src/button.style.ts` lives at `src/` root (not in `src/css/`)
- `ds-modal`: `src/modal.styles.ts` lives at `src/` root AND uses plural `styles`
- All other packages: style file lives in `src/css/{name}.style.ts`
- **WHERE:** `packages/atoms/ds-button/src/button.style.ts`, `packages/molecules/ds-modal/src/modal.styles.ts`

**M2 — Inconsistent test file naming convention**
- ds-button: `Button.test.ts`
- ds-chip, ds-input, ds-select, ds-alert: `*.spec.tsx`
- **WHERE:** Across all packages

**M3 — `hooks.ts` file name does not follow hook naming convention**
- The file `hooks.ts` in ds-select exports `useSelectDropdownNewPositionHook` and `useClickListenerEffect`. The file should be named `selectHooks.ts` or the exports should be organized by name.
- **WHERE:** `packages/atoms/ds-select/src/components/hooks.ts`

**M4 — Coverage artifacts committed to git**
- The `coverage/` folder in ds-button contains Istanbul HTML report files (sorter.js, block-navigation.js, prettify.js, base.css, etc.)
- **WHERE:** `packages/atoms/ds-button/coverage/`
- **Fix:** Add `coverage/` to root `.gitignore`

**M5 — Commented-out JSX in Select.tsx**
- Lines 167-168 and 209 contain commented-out `<fieldset>` tags that were replaced but not removed.
- **WHERE:** `packages/atoms/ds-select/src/components/Select.tsx:167-168,209`

**M6 — Inline SVG icons in Alert.tsx**
- Four SVG icons (success, error, warning, info) are defined as inline render functions inside Alert.tsx, adding ~60 lines of SVG markup to the component.
- **WHERE:** `packages/molecules/ds-alert/src/components/Alert.tsx:37-94`
- As the system grows, these should move to a shared icon package or ds-tokens.

**M7 — `useSelectDropdownNewPositionHook` is an async function that calls hooks**
- Calling Atomico hooks (`useState`, `useEffect`) inside an `async function` is against the hook rules (hooks must be called synchronously).
- **WHERE:** `packages/atoms/ds-select/src/components/hooks.ts:14`

---

## 5. Styling Analysis

This project uses **Atomico's `css` tagged template literals** in `.ts` files — not SCSS Modules. This is the correct approach for Atomico Web Components because styles must be registered as `CSSResult` objects to be injected into the shadow DOM.

| Concern | Finding |
|---------|---------|
| Styling approach | CSS-in-TS (Atomico `css` template) — correct for this stack |
| SCSS modules | Not applicable — Web Components use shadow DOM encapsulation |
| CSS custom properties | Used correctly for theming via `--ds-*` token variables |
| Token integration | Tokens consumed as CSS custom properties at runtime |
| Global CSS | Only in ds-tokens (`typography.css`, `grid.css`) — correct |

**Convention note:** The `frontend-conventions` skill references SCSS Modules and `@foris/avocado-suite`. Those conventions apply to a different project (React-based consumer). This design system IS the component library — it operates at a lower level and must follow Atomico patterns instead.

---

## 6. Convention Compliance

Since this is a Web Components library (not a React app), the team conventions from `frontend-conventions` are partially applicable. Here is an assessment adapted to this context:

| Convention | Applicability | Status |
|-----------|--------------|--------|
| Folder naming (snake-case) | Applicable | ⚠️ Packages use kebab-case (`ds-button`) — this is correct for npm packages but note the convention expects snake_case for folders |
| Component naming (PascalCase) | Applicable | ✅ All components follow PascalCase (`Button.tsx`, `Alert.tsx`) |
| Hook naming (`use*` prefix) | Applicable | ⚠️ `useClickListenerEffect` is not a hook — it wraps `useEffect` but its name implies it's a side-effect util, not a hook |
| Type files (`*.type.ts`) | ✅ Consistent across packages | ✅ |
| Barrel files (`index.tsx`) | Applicable | ✅ All packages have `src/index.tsx` |
| Import order (styles last) | Partially applicable | ⚠️ ds-button imports style at top of Button.tsx via `customProperties` from `button.style` — effectively first, not last |
| Design system usage | N/A — this IS the design system | — |
| JSDoc documentation | Applicable | ⚠️ Only ds-button and ds-modal have JSDoc; other components have none |

---

## 7. Naming Consistency

| Pattern | Finding |
|---------|---------|
| Component files | ✅ All PascalCase: `Button.tsx`, `Chip.tsx`, `Input.tsx`, `Select.tsx`, `Alert.tsx`, `Modal.tsx` |
| Type files | ✅ Consistent: `Button.type.ts`, `Chip.type.ts`, etc. — except ds-input has both `Input.type.ts` AND `types.ts` (redundant) |
| Style files | ⚠️ `button.style.ts` (ds-button root), `modal.styles.ts` (ds-modal root, plural), vs `chip.style.ts`, `input.style.ts`, `select.style.ts`, `alert.style.ts` (all in `src/css/`) |
| Test files | ⚠️ `Button.test.ts` vs `Chip.spec.tsx`, `Input.spec.tsx`, `Select.spec.tsx`, `Alert.spec.tsx` |
| Vite configs | ⚠️ `vite.config.js` (ds-button, ds-modal) vs `vite.config.mts` (ds-chip, ds-input, ds-select, ds-alert) |
| Package names | ✅ All `@karinmelissa/ds-{name}` — consistent |

---

## 8. Large File Analysis

No files exceed 300 lines in source code. All components are well-sized.

| File | Lines | Assessment |
|------|-------|------------|
| `ds-select/src/components/Select.tsx` | 279 | Watch — approaching 300 |
| `ds-button/src/components/Button.tsx` | 210 | Good |
| `ds-alert/src/components/Alert.tsx` | 148 | Good |
| `ds-button/src/css/button.tokens.ts` | 75 | Good |
| `ds-button/src/css/button.state.tokens.ts` | 73 | Good |
| `ds-input/src/components/Input.tsx` | 148 | Good |
| `ds-select/src/components/hooks.ts` | 139 | Good |

**Select.tsx note:** At 279 lines, Select is the most complex component. The `limitNumber`, `isNumberKey`, and position calculation logic could be extracted to the `hooks.ts` file to keep the component under 200 lines.

---

## 9. Module Decomposition

No god-modules detected. This is expected — each package is intentionally scoped to a single component, which is the correct design system pattern.

**Cross-package dependency map:**

```mermaid
graph TD
    T[ds-tokens] -->|CSS custom properties at runtime| B[ds-button]
    T -->|CSS custom properties at runtime| C[ds-chip]
    T -->|CSS custom properties at runtime| I[ds-input]
    T -->|CSS custom properties at runtime| S[ds-select]
    T -->|CSS custom properties at runtime| A[ds-alert]
    T -->|CSS custom properties at runtime| M[ds-modal]
    B -->|import '@karinmelissa/ds-button'| M
```

Only one hard import cross-dependency: ds-modal → ds-button. All others consume tokens through CSS custom property inheritance at runtime (not build-time imports), which is correct.

---

## 10. Dead Code Candidates

| File | Status | Action |
|------|--------|--------|
| `ds-chip/src/components/Chip.spec.tsx` | 100% commented out | Uncomment + fix or delete |
| `ds-button/coverage/` (entire folder) | Istanbul HTML artifacts | Add to `.gitignore`, delete from repo |
| `ds-select/src/components/Select.tsx:167-168,209` | Commented JSX fragments | Delete |
| `ds-input/src/components/Input.tsx:47,55` | Commented `console.log` | Delete |
| `ds-input/src/components/types.ts` | Possibly duplicate of `Input.type.ts` | Verify and consolidate |

---

## 11. Architecture Analysis

**Current pattern:** Monorepo by Atomic Design Layer

```
root/
├── packages/
│   ├── ds-tokens/          ← Foundation layer (Style Dictionary)
│   ├── atoms/              ← Atomic layer (single-element components)
│   │   ├── ds-button/
│   │   ├── ds-chip/
│   │   ├── ds-input/
│   │   └── ds-select/
│   └── molecules/          ← Molecular layer (composes atoms)
│       ├── ds-alert/
│       └── ds-modal/
└── (organisms/ — declared but empty)
```

**Folder responsibility:**

| Folder | Responsibility | Assessment |
|--------|---------------|------------|
| `packages/ds-tokens/` | Source of truth for all design tokens (JSON → CSS/SCSS/JS via Style Dictionary) | ✅ Correct |
| `packages/atoms/*/` | Primitive Web Components, no dependencies on other DS packages | ✅ Correct |
| `packages/molecules/*/` | Composed components, may import atoms | ✅ Correct (ds-modal → ds-button) |
| `packages/organisms/*/` | (empty) Complex page sections that compose molecules | 🔲 Needs definition |

---

## 12. Recommended Architecture

**Verdict: Continue with Monorepo — add automation layer**

The current architecture is **already well-suited** for a design system. Each component as an independent npm package is the industry standard (see: MUI, Radix, Shoelace). The work needed is not structural change but **operational maturity** to support the stated goal of AI-assisted scaling.

### Proposed enhanced structure

```
uikit-atomico/
├── packages/
│   ├── ds-tokens/                  ← (existing — correct)
│   ├── atoms/                      ← (existing — correct)
│   │   ├── ds-button/
│   │   ├── ds-chip/
│   │   ├── ds-input/
│   │   └── ds-select/
│   ├── molecules/                  ← (existing — correct)
│   │   ├── ds-alert/
│   │   └── ds-modal/
│   └── organisms/                  ← (declared, needs first package)
├── tools/                          ← NEW — automation & codegen
│   ├── plop/
│   │   ├── plopfile.js             ← Component generator entry point
│   │   └── templates/
│   │       ├── Component.tsx.hbs
│   │       ├── Component.type.ts.hbs
│   │       ├── Component.spec.tsx.hbs
│   │       ├── component.style.ts.hbs
│   │       ├── index.tsx.hbs
│   │       └── package.json.hbs
│   └── scripts/
│       └── validate-exports.js     ← CI check: all exports resolve
├── turbo.json                      ← NEW — build caching
├── pnpm-workspace.yaml             ← Optional: migrate from npm workspaces
└── package.json
```

### Canonical per-package template (standardize to this)

Every package — atom, molecule, organism — should follow this exact structure:

```
packages/{layer}/ds-{name}/
├── src/
│   ├── components/
│   │   ├── {Name}.tsx              ← Component (PascalCase)
│   │   ├── {Name}.type.ts          ← Prop types
│   │   └── {Name}.spec.tsx         ← Tests (Vitest + @open-wc/testing)
│   ├── css/
│   │   └── {name}.style.ts         ← CSS-in-TS (Atomico css``)
│   └── index.tsx                   ← Barrel: export { Name } from './components/{Name}'
├── lib/                            ← Build output (gitignored or published)
├── types/                          ← Type declaration output
├── wrapper/                        ← Framework wrappers (auto-generated)
├── package.json
├── tsconfig.json
├── tsconfig.build.json
└── vite.config.mts                 ← Always .mts (TypeScript config)
```

**What to change in existing packages:**
- Move `ds-button/src/button.style.ts` → `ds-button/src/css/button.style.ts`
- Move `ds-modal/src/modal.styles.ts` → `ds-modal/src/css/modal.style.ts`
- Rename `ds-button/vite.config.js` → `vite.config.mts`
- Rename `ds-modal/vite.config.js` → `vite.config.mts`

### Types strategy

| Type | Location |
|------|----------|
| Component props | `src/components/{Name}.type.ts` with each component |
| Hook types | Inline in the hook file |
| Token types | `packages/ds-tokens/src/tokens.d.ts` |
| Utility types | `src/components/types.ts` (only if shared within the package) |

### Token strategy (already good, minor additions)

```
ds-tokens/
├── tokens/
│   ├── globals/            ← Primitive values (colors, spacing, typography)
│   └── brandsColors/       ← Brand-specific theme overrides (theme1-4)
├── layout/grid.css         ← Layout utilities
├── typography/typography.css
└── build/                  ← Generated output (gitignore this)
    ├── css/{theme}/*.css
    ├── scss/{theme}/*.scss
    └── js/tokens.js
```

**Recommendation:** Add `build/` to `.gitignore` and generate tokens as part of CI, not committed artifacts.

---

## 13. Proposed Folder Structure Changes

The monorepo structure is correct. Changes are **normalization only**, not reorganization.

### Immediate fixes (zero risk)

```
# Normalize style file location
mv packages/atoms/ds-button/src/button.style.ts
   packages/atoms/ds-button/src/css/button.style.ts

mv packages/molecules/ds-modal/src/modal.styles.ts
   packages/molecules/ds-modal/src/css/modal.style.ts

# Normalize vite configs to TypeScript
mv packages/atoms/ds-button/vite.config.js vite.config.mts
mv packages/molecules/ds-modal/vite.config.js vite.config.mts

# Clean up
echo "coverage/" >> .gitignore
rm -rf packages/atoms/ds-button/coverage/
```

### New additions for AI-assisted scaling

```
# Add build caching
touch turbo.json

# Add component generator
npm install --save-dev plop
mkdir -p tools/plop/templates
touch tools/plop/plopfile.js
```

---

## 14. Priority Matrix

| # | Issue | Effort | Impact | Priority |
|---|-------|--------|--------|----------|
| 1 | Add scaffolding tool (Plop) for new component generation | Medium | High — directly enables AI scaling | P0 |
| 2 | Fix Button test prop-value mismatch (size="large" → "lg") | Trivial | High — broken test in CI | P0 |
| 3 | Write ds-modal tests | Easy | High — zero test coverage on a molecule | P0 |
| 4 | Uncomment + fix ds-chip tests | Easy | High — false sense of coverage | P0 |
| 5 | Add turbo.json for build caching | Easy | Medium — build speed as project grows | P1 |
| 6 | Standardize vite.config to .mts across all packages | Trivial | Medium — consistent template | P1 |
| 7 | Move ds-button/ds-modal style files to src/css/ | Trivial | Medium — canonical template consistency | P1 |
| 8 | Fix ESLint to include .ts files | Trivial | Medium — TypeScript files not linted | P1 |
| 9 | Remove web-test-runner configs, standardize on Vitest | Medium | Medium — one test runner = one AI target | P2 |
| 10 | Add coverage/ to .gitignore and clean ds-button | Easy | Low — repo hygiene | P2 |
| 11 | Extract inline SVGs from Alert.tsx | Medium | Low — maintenance | P3 |
| 12 | Fix async hook issue in ds-select/hooks.ts | Medium | Low — correctness | P3 |
| 13 | Add build/ to ds-tokens .gitignore | Easy | Low — repo hygiene | P3 |
| 14 | Delete commented code (Select.tsx, Input.tsx) | Trivial | Low — cleanliness | P3 |

---

## Appendix: For AI-Assisted Scaling

The user's stated goal is to scale this project using AI with global definitions and automated processes. Here are the specific enablers needed:

### What AI tools need to generate a new component reliably

1. **A runnable command:** `npm run generate` → prompts for name + layer → creates all files
2. **A single canonical template** — currently ambiguous (ds-button diverges from the pattern)
3. **A working test example to copy** — ds-alert's `Alert.spec.tsx` is the cleanest model
4. **Consistent config files** — currently `vite.config.js` vs `.mts` confuses generators

### Minimum Plop setup

```js
// tools/plop/plopfile.js
module.exports = function (plop) {
  plop.setGenerator('component', {
    description: 'Create a new DS component package',
    prompts: [
      { type: 'input', name: 'name', message: 'Component name (e.g. Button):' },
      { type: 'list', name: 'layer', message: 'Layer:', choices: ['atoms', 'molecules', 'organisms'] },
    ],
    actions: [/* generate all 7 files from templates */]
  });
};
```

### Global definitions to document (for AI context)

Create a `COMPONENT-SPEC.md` at the root defining:
- How Atomico props work (`reflect: true`, value factories)
- How custom events work (`useEvent`)
- How CSS tokens are consumed (`var(--ds-*)`)
- How to write wrappers for React/Vue/Preact

This file becomes the AI's context document for every component generation request.
