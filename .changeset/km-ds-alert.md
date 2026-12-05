---
"@karinmelissa/ds-alert": major
---

KM 1.0: the alert takes the KM style. The background is `{type}-subtle`. The border line, title, text and the 20 px state icon (KM's triangle, square, circle or circle with check, from ds-icon) are all `{type}`. Corners use `--ds-radius-container`. The layout is one row: icon, then title and text, then the close button. The close button has a 44 × 44 px touch area and a 2 px `focus-ring` outline. Styles are static: no `<style>` element is rebuilt on each render. An unknown `type` still falls back to `info`.

**Breaking:**

- The alert no longer sets `state="<type>"` on the buttons of its `content-button` slot, because `state` is deprecated in ds-button 4.0. If you want a variant on those buttons, set it yourself.
- New markup: `.alert-wrapper` contains `.title-icon`, `.body` (`.title` and `.content`) and `.close-icon`. The `.header` element is gone.
- The public CSS API is now `--ds-alert--background`, `--ds-alert--color`, `--ds-alert--border-width` and `--ds-alert--radius`.
- Removed custom properties: `--ds-alert--background-color`, every `--ds-alert--font-*`, `-spacing-*`, `-title-*`, `-content-*`, `-gap-element` and `-min-width-*`, plus `--ds-icon--start-color` and `--ds-icon--close-color`.
