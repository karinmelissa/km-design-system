## ADDED Requirements

### Requirement: Avatar API

`<ds-avatar>` SHALL have these props: `name` (String, `""`), `src` (String, `""`), `size` (`"sm" | "md" | "lg"`, `"md"`, reflected), `status` (`"" | "available" | "away"`, `""`, reflected), `availableLabel` (String, `"disponible"`), `awayLabel` (String, `"ausente"`). No slots, no events. Public CSS custom properties are documented with `@cssprop`.

#### Scenario: Default props

- **WHEN** `<ds-avatar name="Ana Ruiz">` renders
- **THEN** `size` is `"md"`, it is 48 px wide and shows the initials `AR`

### Requirement: Avatar image and fallback

With `src` the avatar SHALL show the image cropped to the circle (`object-fit: cover`, no border). Without `src`, or when the image fails to load, it SHALL show the initials of `name` (first letters of the first and last words, uppercased; one letter for a single word) in the `code` family at weight 600 and 40 % of the diameter, in `--ds-color-text-primary` on `--ds-color-surface-sunken`. A new `src` SHALL retry the image.

#### Scenario: Broken image

- **WHEN** `src` points to an image that fails to load
- **THEN** the initials show instead

### Requirement: Avatar accessible name and status

The avatar SHALL expose `role="img"` with `aria-label` = `name`, followed by `, <availableLabel>` or `, <awayLabel>` when `status` is set; the inner `<img>` has `alt=""`. The status SHALL be a 10 px square at the bottom right with a 2 px `--ds-color-surface` border and `--ds-radius-check`, filled with `--ds-color-code-ok` (`available`) or `--ds-color-text-secondary` (`away`).

#### Scenario: Name with status

- **WHEN** `<ds-avatar name="Ana Ruiz" status="available">` renders
- **THEN** its accessible name is `Ana Ruiz, disponible`

### Requirement: Avatar sizes

`sm`, `md` and `lg` SHALL be 32, 48 and 72 px, always a circle (`--ds-radius-round`).

#### Scenario: Large size

- **WHEN** `size="lg"`
- **THEN** the avatar is 72 × 72 px
