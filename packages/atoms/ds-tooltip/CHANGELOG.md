# @karinmelissa/ds-tooltip

## 1.0.0

### Major Changes

- 99a0fbe: New package (first version 1.0.0, KM wave 1): `<ds-tooltip>`, short help for its trigger.
  
  - Shows on hover and focus after `delay` (default 300 ms); `placement` `top` (default),
    `bottom`, `start`, `end`. `open` reflects whether it is showing.
  - WCAG 1.4.13: Escape dismisses it, it stays while the pointer is over the bubble (a transparent
    bridge covers the gap), and it hides on blur or when the pointer leaves.
  - Describes its trigger with `aria-description` (the bubble is in the shadow root, out of reach of
    `aria-describedby`) and removes it when the tooltip goes away. The trigger must be the element
    that takes focus: a native button or link.
  - KM look: inverse surface and text, mono 12 px, 6 x 10 px padding, `--ds-radius-badge`, no
    shadow, a square arrow.
