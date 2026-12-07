# button-cta-variants Specification

## Purpose

ds-button's KM CTA variants (cta-1, cta-2, cta-3) and their build-computed hover and pressed states.

## Requirements

### Requirement: Call-to-action variants

ds-button SHALL accept `variant="cta-1" | "cta-2" | "cta-3"` in addition to `primary`, `secondary` and `tertiary`. A CTA variant SHALL use `--ds-color-cta-N` as background, `--ds-color-on-cta-N` as text, and `--ds-color-cta-N-hover` / `-active` on hover and press.

#### Scenario: Hover on a CTA

- **WHEN** the pointer is over an enabled `<ds-button variant="cta-2">`
- **THEN** its background resolves to `--ds-color-cta-2-hover`

### Requirement: Variants of the KM button

`primary` SHALL use `action` / `on-action` with the computed hover and active roles; `secondary` SHALL be transparent with a `--ds-border-width` border in `--ds-color-border` and `text-primary` text, `surface-band` on hover; `tertiary` SHALL have no border and an underline of `--ds-border-width`. Disabled SHALL use `surface-disabled` and `text-disabled` for every variant.

#### Scenario: Disabled CTA

- **WHEN** `<ds-button variant="cta-1" disabled>` renders
- **THEN** its background is `--ds-color-surface-disabled` and its text `--ds-color-text-disabled`

### Requirement: Deprecated state

The `state` prop SHALL keep working in 4.x, mapping `error`, `warning`, `success` and `info` to the feedback roles of the variant, and SHALL be documented as deprecated, to be removed in 5.0.

#### Scenario: State on a primary button

- **WHEN** `<ds-button state="error">` renders
- **THEN** its background is `--ds-color-error` and its text `--ds-color-on-error`
