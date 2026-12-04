---
"@karinmelissa/ds-button": minor
---

New `type` prop (`button` by default, `submit`, `reset`): the element is form-associated, so `type="submit"` submits its form (running validation) and `type="reset"` resets it; a disabled `<fieldset>` disables it. A link with `disabled` or `loading` drops its `href` and announces `aria-disabled`. While loading, the label stays the accessible name (visually hidden): `ariaLabel` is no longer needed.
