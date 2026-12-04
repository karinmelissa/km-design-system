## Why

The third audit (7.8/10) left defects that hurt consumers of 2.0 today and can be fixed without
breaking the API: `<ds-button>` cannot submit or reset its form, its disabled link still navigates
with the keyboard and it loses its accessible name while loading; ds-input declares invalid HTML
types (`inputMode`, `autocapitalize`, `autocomplete`, `type`) that the React JSX types inherit and
it swallows the native `input` event; five built-in texts are hard-coded in Spanish; and the code
mixes three formatting styles while Windows checkouts get CRLF noise. Fixing them now keeps 2.x
usable until the 3.0 naming clean-up.

## What Changes

- **ds-button** becomes form-associated: new prop `type` (`"button" | "submit" | "reset"`,
  default `"button"`, reflected). `type="submit"` requests submission of its form (running
  validation) and `type="reset"` resets it; a disabled `<fieldset>` disables it. With `href`,
  `disabled` or `loading` render a link without `href`, with `aria-disabled="true"`, out of the tab
  order. While `loading` the label stays in the accessibility tree (visually hidden), so the
  button keeps its accessible name. The `name` prop, which never had an effect, is documented as
  such (removal is for 3.0).
- **ds-input** types match HTML: `inputMode` accepts `none | text | decimal | numeric | tel |
search | email | url`; `autocapitalize` accepts `"sentences"` (the invalid `"sentence"` is
  dropped from the type); `autocomplete` covers the WHATWG autofill tokens commonly used
  (`email`, `username`, `tel`, `url`, `bday`, …); `type` accepts `text | password | email |
number | search | tel | url`. The native `input` event is no longer stopped: it reaches the
  host as in a native field, and `ds-input` is still dispatched. Type-only corrections are not
  runtime changes.
- **Built-in texts become props** with the current Spanish text as default (no visible change):
  ds-alert `closeLabel`, ds-modal `closeLabel`, ds-input `showPasswordLabel` and
  `hidePasswordLabel`, ds-checkbox and ds-select `requiredMessage`. AGENTS.md states the rule:
  every built-in text is a prop; defaults stay Spanish in 2.x.
- **ds-alert** validates `type`: an unknown value renders as `info` instead of producing broken
  CSS.
- **Formatting**: Prettier (2 spaces, double quotes, semicolons, width 100) with
  `.prettierrc.json`, `.editorconfig`, `.gitattributes` (`eol=lf`), Prettier in lint-staged and a
  `format:check` CI step; one isolated formatting commit listed in `.git-blame-ignore-revs`.
- `Button.test.ts` becomes `Button.spec.tsx`, like every other package.

No breaking change: all new props have defaults that keep today's behaviour; minor bumps for
ds-button, ds-input, ds-alert, ds-modal, ds-checkbox and ds-select.

## Capabilities

### New Capabilities

- `button-form-actions`: ds-button `type`, submit/reset of its form, fieldset disabling, disabled
  link and accessible name while loading.
- `input-html-types`: ds-input `type`, `inputMode`, `autocapitalize` and `autocomplete` values
  match HTML, and the native `input` event reaches the host.
- `component-text-props`: every built-in text of a component is a prop with a default.
- `code-formatting`: one formatter and LF line endings for the repository, enforced on commit and
  in CI.

### Modified Capabilities

- `form-associated-fields`: ds-checkbox and ds-select take their `valueMissing` message from the
  new `requiredMessage` prop.

## Impact

- Packages: `ds-button`, `ds-input`, `ds-alert`, `ds-modal`, `ds-checkbox`, `ds-select` (minor),
  regenerated `custom-elements.json`, README API sections, `llms.txt` and `./jsx` types.
- Public API: new props `type` (ds-button), `closeLabel` (ds-alert, ds-modal),
  `showPasswordLabel`/`hidePasswordLabel` (ds-input), `requiredMessage` (ds-checkbox,
  ds-select); widened ds-input types; ds-input lets the native `input` event bubble.
- Accessibility: ds-button can submit forms, its disabled link is not operable and it keeps its
  name while loading (removes a "Known debt" entry in AGENTS.md); texts can be localized.
- Tooling: new dev dependency `prettier`, root config files, CI step; a repository-wide
  formatting commit (no code change).
- Stories: ds-button "In a form" story with a play function; stories for the new props.
