## Context

2.0 is published (components 2.0.0). ds-input, ds-checkbox and ds-select are form-associated
through Atomico 2 (`c(view, { form: true })`, `useInternals`, `useFormReset`,
`useFormDisabled`) and a local `form.ts` copied in each package. ds-button renders a
`<button>` or `<a>` inside its shadow root, so the browser never treats it as part of the light-DOM
form. The repository has no formatter: files use tabs, 2 or 4 spaces and both quote styles, and
on Windows `core.autocrlf=true` makes every build mark the `package.json` files as modified.

## Goals / Non-Goals

**Goals:**

- ds-button submits and resets forms, follows a disabled fieldset, never navigates when
  disabled or loading, and keeps its name while loading.
- ds-input's declared types match HTML; its native `input` event reaches consumers.
- Every built-in text is a prop, with no visible change.
- One formatter and LF line endings, enforced on commit and in CI.

**Non-Goals:**

- Renaming props (`helperMessage`/`helperText`, `show`/`open`), removing `name` from ds-button,
  changing default texts or languages: 3.0.
- Sharing `form.ts` in a `ds-core` package: phase 12.
- Implicit submission (Enter in a ds-input submitting the form): the inner input belongs to the
  shadow tree, so the browser does not do it; out of scope, documented.

## Decisions

**`type` defaults to `"button"`, not the native `"submit"`.** 2.0 buttons inside forms do nothing
today; a `"submit"` default would start submitting forms in every consumer on a minor release.
Alternative (native default) rejected as a behaviour break; revisit in 3.0.

**Submit with `form.requestSubmit()` without a submitter.** `requestSubmit(submitter)` only
accepts a native submit button of the form, and the custom element is not one, so the call runs
validation and fires `submit` with `event.submitter === null`; the button's `name`/`value` are not
added to the form data (documented). Alternative: insert a hidden native `<button>` in the light
DOM and click it; rejected because a component must not add nodes to the consumer's DOM.

**Form owner from `ElementInternals.form`.** `c(ButtonView, { form: true })` makes the element
form-associated, so `internals.form` follows nesting and the `form="<id>"` attribute natively.
ds-button only needs `internals.form`, `useFormDisabled`; it submits no value, so it does not
use `form.ts`.

**Activation on the inner element's `click`.** Enter and Space on a native `<button>` already
produce `click`, so one handler covers pointer and keyboard; the host's `click` still bubbles to
consumers as before.

**Disabled link.** Render `<a>` with `role="link"`, `aria-disabled="true"`, `tabindex="-1"` and no
`href` when `disabled || loading`. Alternative (keep `href`, `preventDefault`) rejected: the
link would still be announced as a working link and could be opened from the context menu.

**Loading keeps the label in the tree.** Render the spinner with `aria-hidden="true"` and keep
`<span class="label">` wrapping the slot, hidden with a visually-hidden class instead of
removing it. The name stays the slot text; `aria-busy` tells assistive technology it is busy.

**Native `input` passes; `change` stays internal.** Remove `stopPropagation` and
`stopImmediatePropagation` from both handlers. `input` is composed and reaches the host
retargeted; `change` is not composed, so it never left the shadow root and consumers keep using
`ds-change`. Consumers listening to both `input` and `ds-input` now get both (additive, minor).

**Text props: camelCase prop, kebab attribute, Spanish default.** Same pattern as existing props
(`helperText` → `helper-text`), not reflected (they are configuration, not state). Default
language for 2.x is Spanish to avoid visible changes; AGENTS.md records the rule.

**Alert type whitelist** in the view: `const kind = TYPES.includes(type) ? type : "info"` used for
the icon, the role and the custom properties.

**Prettier defaults + width 100.** Spaces (52 files) and double quotes (47) are the slight
majority; Prettier's defaults match both, so only `printWidth` is set. `.prettierignore` excludes
build output, generated files, lockfile, CHANGELOGs, `openspec/changes/archive` and
`docs/archive`. Order of commits: tooling, then one formatting-only commit (also renormalising
line endings with `git add --renormalize .`), then the code changes, so their diffs stay
readable. The formatting commit hash goes into `.git-blame-ignore-revs`.

## Risks / Trade-offs

- [The formatting commit conflicts with open branches] → only PR #30 is open and it is the base
  of this branch; future branches rebase once.
- [Prettier rewrites the CSS-in-TS template literals] → Prettier formats embedded CSS in `css\``
only for known tags; check the diff of style files and run story tests (visual output must not
change). If it changes them, set `embeddedLanguageFormatting: "off"`.
- [Generated README API sections reformatted] → README files are in `.prettierignore` apart from
  the root README and docs; `docs:check` keeps verifying the generated parts.
- [`submit` with `submitter === null` surprises consumers] → documented in the README API and the
  migration notes of the changeset.
- [ds-button becoming form-associated changes `el.form`/`el.disabled` behaviour] → `disabled`
  stays a prop; `form` is the native read-only getter, which ds-button never had.

## Migration Plan

Minor releases; no consumer action needed. Consumers who listened to `input` on a parent and
filtered out ds-input events can drop that filter. Rollback: revert the PR; the formatting commit
can stay.

## Open Questions

None blocking. Default text language and the `type` default are revisited in 3.0.
