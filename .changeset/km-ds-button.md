---
"@karinmelissa/ds-button": major
---

KM 1.0: the button takes the KM style.

- New variants `cta-1`, `cta-2` and `cta-3` (calls to action, one per view): `--ds-color-cta-N` with its computed hover and active, text `--ds-color-on-cta-N`.
- `primary` on `action`; `secondary` transparent with a `--ds-border-width` line in `--ds-color-border` and `text-primary` text; `tertiary` underlined with the border width; both with `surface-band` on hover. Disabled is `surface-disabled` with `text-disabled` in every variant. Focus: a 2 px `focus-ring` outline offset by 2 px.
- Corners `--ds-radius-control`, type `--ds-type-button`; KM sizes sm 14 px, md 17 px, lg 19 px with `--ds-space-*` padding, always at least 44 px high; icon-only buttons are 44 × 44. Slotted icons are 20 px. Transitions use `--ds-motion-fast`.
- Styles are static (host attribute rules): no `<style>` element is rebuilt on render.
- `state` is **deprecated** (KM has no state buttons): it still maps `error`, `warning`, `success` and `info` to the feedback roles and is removed in 5.0. Use a variant.

**Breaking:** the public CSS API is now `--ds-button--background`, `-background-hover`, `-background-active`, `-color`, `-border-color`, `-border-width` and `-radius`. Removed: `--ds-button--background-focus`, `-background-disabled`, `-color-hover`, `-color-active`, `-color-focus`, `-color-disabled`, `-border-color-hover`, `-border-color-active`, `-border-color-focus`, `-border-color-disabled`, `-border-width-focus` and `-text-decoration`. Buttons are taller (44 px minimum) and fill their host's width when the host is sized.
