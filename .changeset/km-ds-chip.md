---
"@karinmelissa/ds-chip": major
---

KM 1.0: the chip takes the KM style. Mono 13 px (`--ds-type-label`), 8 × 12 px padding, a `--ds-border-width` line in `border-control` on `surface-raised` and `--ds-radius-control` corners, at least 44 px high. Selected, it fills with `action`, text `on-action`, and shows a leading 16 px `check` line icon (hidden from assistive technology: `aria-pressed` carries the state); hover and press use `surface-band` / `surface-sunken`, or the computed action states when selected. Disabled uses `surface-disabled` and `text-disabled`. Focus: a 2 px `focus-ring` outline offset by 2 px.

**Breaking:**

- The selected chip no longer shows a trailing close icon (it read as "remove" without removing); a custom `icon` slot is hidden while selected, replaced by the check.
- The public CSS API is now `--ds-chip--background`, `-color`, `-border-color`, `-background-selected`, `-color-selected` and `-radius`. Removed: `--ds-chip--background-hover`, `-background-pressed`, `-background-selected-hover`, `-background-disabled`, every `--ds-chip--label-*`, `-icon-color*`, `-skip-color*` and `-border-primary-focused`.
