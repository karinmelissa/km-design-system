---
"@karinmelissa/ds-modal": major
---

KM 1.0: the modal takes the KM style.

- **Panel:** `surface-raised` with a `--ds-border-width` line in `border` and `--ds-radius-container` corners, with no shadow. It is at most 520 px wide and keeps a 24 px margin on small screens.
- **Signature:** the 6 px `--ds-stripe-signature` bar (accent-1, accent-2, accent-3) sits on top.
- **Header:** the title is in `heading-3`. The close button is a 44 × 44 px icon-only ds-button.
- **Body:** text is in `body` on `text-secondary`.
- **Footer:** actions are aligned right with a 12 px gap. The fixed 80 px footer and its top border are gone.
- **Entrance:** fades and rises 8 px over `--ds-motion-base`. There is no entrance animation under `prefers-reduced-motion`.

**Breaking:**

- Spacing, sizes and fonts now come from the KM tokens instead of hard-coded values and `--ds-globals-font-family-primary`.
- The new public CSS API is `--ds-modal--background`, `--ds-modal--border-color`, `--ds-modal--border-width`, `--ds-modal--radius`, `--ds-modal--max-width` and `--ds-modal--scrim`.
