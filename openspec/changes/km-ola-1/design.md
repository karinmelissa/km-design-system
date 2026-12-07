## Context

After KM 1.0 the repo has eight packages that follow one contract (`check:components`), one token model (roles, shape, `--ds-type-*`, `--ds-space-*`) and two form hooks in `ds-core` (`useFormField`, `useFieldsetDisabled`). PR #46 makes the generator emit Prettier-clean packages and extends the contract (no inline SVG, no `|| "…"` fallback texts, no views inside `c()`). Wave 1 adds six atoms; three of them (radio, switch, tooltip) have interaction patterns the repo has not built yet. Reference components: ds-checkbox (form field) and ds-alert.

## Goals / Non-Goals

**Goals:**

- Six packages that pass the definition of done in AGENTS.md on the first PR, built in the order radio → switch → badge → loader → tooltip → avatar (forms first, then the building blocks of wave 2).
- Settle the patterns that waves 2 and 3 will reuse: a group of form options across shadow roots (radio, then SegmentedControl), a non-modal popup tied to a trigger (tooltip, then the Table's sort hints), a delayed status (loader).

**Non-Goals:**

- Positioning engine or viewport flip for the tooltip; an avatar group; new tokens or roles (only new contrast pairs over existing roles).
- Changes to the eight existing packages.

## Decisions

### 1. Radio: a group element owns the form value

Native radios group by `name` only inside one tree; each `<ds-radio>` has its own shadow root, so the grouping and the arrow-key behaviour must be built. `<ds-radio-group>` is the form-associated element (`form: true`, `useFormField`, `useFieldsetDisabled`, `useFormReset`, `setValidity` for `required`); it reads its `ds-radio` children from the default slot, keeps one checked, gives `tabindex="0"` to the checked radio (or the first enabled one) and `-1` to the rest, and handles ArrowDown/ArrowRight and ArrowUp/ArrowLeft (wrap around, skip disabled, move focus and select) and Space. `<ds-radio>` renders `role="radio"` and `aria-checked` and is not form-associated. Both elements live in the `ds-radio` package, registered from one `src/index.tsx`, so an atom never depends on another component package.

- Alternative: each `ds-radio` form-associated with a shared `name`, as native. Rejected: each would submit its own entry, and none can see the others to uncheck them or move focus.
- Alternative: two packages (`ds-radio`, `ds-radio-group`). Rejected: the group would depend on the radio package, which the atom rule forbids, and neither is useful alone.
- Consequence: the generator scaffolds one tag; `<ds-radio-group>` is added by hand in the same package. `check:components` only requires the package's own tag, so a second one passes; the JSX types and README generation must be checked with two declarations (task 1.2).

### 2. Switch: a form field like ds-checkbox, with `role="switch"`

KM says "for forms that are submitted, use Checkbox", but a switch inside a settings form is common and the plan puts Switch with Radio "to close the form set". `ds-switch` follows ds-checkbox: `form: true`, submits `name=value` (default `on`) while on, `useFormReset`, fieldset disabled. A `<button role="switch" aria-checked>` in the shadow root carries focus and Space/Enter; the visible label is a `<label>` via the `label` prop and clicking it toggles. No `required`/`requiredMessage` (a required switch makes little sense; native switches do not exist to copy).

### 3. Tooltip: describe the trigger with `aria-description`, not `aria-describedby`

The trigger is light DOM (slotted), the bubble is in the tooltip's shadow root; an id reference cannot cross that boundary, and cross-root ARIA (`ariaDescribedByElements` with an element in another root) is not usable today. The tooltip sets `aria-description="<text>"` on the first slotted element (and removes it on disconnect or when `text` changes), and the bubble is `role="tooltip"` with `aria-hidden="true"` so the text is announced once.

- Alternative: copy the text into a visually hidden light-DOM node and point `aria-describedby` at it. Works in more readers but writes into the app's DOM and must clean up; kept as a fallback if the story tests show axe or a reader missing `aria-description`.
- Show: `pointerenter`/`focusin` start a 300 ms timer (`delay` prop); hide on `pointerleave` of both trigger and bubble, `focusout`, and Esc (on the document while open). The bubble stays while hovered (WCAG 1.4.13 hoverable). Placement by CSS (`:host([placement=…])`), no measurement.

### 4. Loader: one element, four variants, no SVG

`variant` switches the markup; all shapes are CSS (`border-radius` for the sun and quarter circle), so the contract's inline-SVG rule holds and the colours stay roles (`accent-1…3`, `block`). `role="status"` lives on the host's inner wrapper with a visually hidden `label`; `progress` uses `role="progressbar"`, `aria-valuenow`, `aria-valuemin="0"`, `aria-valuemax`, and the same `label` as its name. `delay` (ms, default 300) keeps the element empty until the timer ends, matching KM's "only if the wait exceeds 300 ms", and resets when the element reconnects. Under `prefers-reduced-motion: reduce` animations are `none` and a static state shows (all three segments lit; the progress fill at its value).

### 5. Avatar: initials computed in the view, status in the name

Initials are the first letter of the first and last words of `name`, uppercased (one letter for one word). The `<img>` gets `alt=""` and the host's inner wrapper `role="img"` with `aria-label` = `name` plus `, <statusLabel>` when `status` is set, so the image, initials and status read as one name. An `error` on the image switches to initials (state reset when `src` changes).

### 6. Badge: a span with variant selectors only

Static styles with `:host([variant=…])`; the content is the default slot, uppercased by CSS (`text-transform`) so the source text stays readable for screen readers and translation.

### 7. Versions: new packages start at 1.0.0

The generator writes a `minor` changeset (0.0.0 → 0.1.0). The six follow a finished KM spec and the 4.x contract, so their changesets are `major` (→ 1.0.0), like ds-icon and ds-core in KM 1.0. Decided by Karin on 2026-12-07.

## Risks / Trade-offs

- [`aria-description` support varies across screen readers] → story test asserts the attribute; manual check with NVDA + Chrome and VoiceOver + Safari before merging the tooltip; fallback in decision 3.
- [A DS component as trigger: ds-button takes focus inside its own shadow root, so the `aria-description` on its host is not announced] → documented on ds-tooltip; stories use native triggers; follow-up after the wave: ds-button (and other focusable DS components) forward `aria-description` to their inner control.
- [Radio group focus across shadow roots is new code] → unit specs for every key and for disabled options; a `play` function per keyboard path; Firefox and WebKit via `test:browsers`.
- [Delay of the loader hides it in tests and stories] → stories set `delay="0"`; a spec covers the timer with fake timers.
- [Animations make axe and story snapshots flaky] → stories run with reduced motion where the state is static; the contract already forbids per-render `<style>`.
- [Tooling written for one tag per package] → task 1.2 checks `generate-jsx-types`, `generate-docs` and `check:jsx-types` with two tags before the radio PR.

## Migration Plan

Additive: six new packages, no breaking change. One PR per component, stacked in the build order, each with its changeset; the release PR that changesets opens is merged after the six (or earlier per component, at Karin's choice). Rollback = not publishing the package.

## Decisions taken in review (2026-12-07)

- First version: 1.0.0 (decision 7), with `major` changesets.
- Tooltip: `aria-description` on the trigger is the default (decision 3). The light-DOM fallback is used only if the screen-reader pass (task 3.3) shows a reader missing the description.
