# stripe-signature Specification

## Purpose

The `--ds-stripe-signature` hard-stop stripe that replaces the retired gradients.

## Requirements

### Requirement: Accent stripe token

The build SHALL emit `--ds-stripe-signature` as a `linear-gradient` with three equal hard-stop segments in `--ds-color-accent-1`, `--ds-color-accent-2` and `--ds-color-accent-3`, with no smooth transition between colours.

#### Scenario: Hard stops

- **WHEN** a consumer reads `--ds-stripe-signature`
- **THEN** each colour stop shares its position with the previous segment's end (no blended band between segments)

### Requirement: Stripe declared in every style block

`--ds-stripe-signature` SHALL be declared in each style block, so it resolves to the accents of the nearest `data-style`; the accents are `light-dark()` values, so it follows the nearest `data-mode` too.

#### Scenario: Nested style

- **GIVEN** a Terminal page with `<div data-style="groovy">`
- **WHEN** an element inside the div paints `background: var(--ds-stripe-signature)`
- **THEN** the segments are `#E2582B`, `#F2B035` and `#2F7F79`

#### Scenario: Nested dark mode

- **GIVEN** `<html data-style="tech">` and `<div data-mode="dark">` inside it
- **WHEN** an element inside the div paints the stripe
- **THEN** the first segment is the Tech dark accent `#7FA6BA`, not the light `#3E5C6B`
