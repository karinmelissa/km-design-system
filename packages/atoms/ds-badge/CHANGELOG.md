# @karinmelissa/ds-badge

## 1.0.0

### Major Changes

- 7886ae4: New package (first version 1.0.0, KM wave 1): `<ds-badge>`, a short label for a category or a
  state.
  
  - KM look: the mono label style in uppercase (visual only: the text keeps its case for screen
    readers and translation), 4 x 10 px padding, `--ds-radius-badge`.
  - `variant`: `neutral` (outlined, default), `cta-1`…`cta-3` (CTA fill with its on-colour) and
    `info`, `success`, `warning`, `error` (`-subtle` fill with the state colour as text).
  - Not interactive (no role, not focusable): a pressable label is ds-chip.
