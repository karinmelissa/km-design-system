# @karinmelissa/ds-avatar

## 1.0.0

### Major Changes

- 8b7a39b: New package (first version 1.0.0, KM wave 1): `<ds-avatar>`, the photo or initials of a person
  in a circle.
  
  - `src` shows the photo (cover crop, no border); without it, or when it fails to load, the
    initials of `name` show in mono 600 on surface-sunken. A new `src` tries again.
  - `size`: `sm` 32 px, `md` 48 px (default), `lg` 72 px.
  - `status`: `available` (code-ok) or `away` (text-secondary), a 10 px square at the bottom right.
  - One image (`role="img"`) named by `name` plus the status label (`availableLabel` «disponible»,
    `awayLabel` «ausente»); the photo itself has an empty `alt`.
