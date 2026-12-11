---
"@karinmelissa/ds-button": minor
"@karinmelissa/ds-chip": minor
"@karinmelissa/ds-tooltip": patch
---

ds-button and ds-chip pass `aria-description` on to their inner button (ds-button also to its
link), through a new `ariaDescription` prop (attribute `aria-description`). ds-tooltip sets that
attribute on its trigger, so a tooltip around a ds-button or ds-chip is now announced by screen
readers; before, the description stayed on the host, which does not take focus. The ds-tooltip
docs now name both as valid triggers.
