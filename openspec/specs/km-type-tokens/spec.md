# km-type-tokens Specification

## Purpose

The KM type families and the named text styles `--ds-type-<name>-*`.

## Requirements

### Requirement: KM font families

`--ds-globals-font-family-primary` SHALL be `"Space Grotesk", system-ui, sans-serif` and a new `--ds-globals-font-family-mono` SHALL be `"JetBrains Mono", ui-monospace, monospace`. `--ds-globals-font-family-secondary` SHALL resolve to the primary family and be documented as deprecated.

#### Scenario: Mono family

- **WHEN** a consumer reads `--ds-globals-font-family-mono`
- **THEN** the value starts with `"JetBrains Mono"`

### Requirement: Exact KM sizes and weight

The font-size scale SHALL include 13, 17, 26, 44, 84 and 104 px (as rem) besides the existing steps, and the weight scale SHALL include 500 (`medium-500`) and 800 (`extrabold-800`, the `[KM]` logotype).

#### Scenario: Display size

- **WHEN** a consumer reads the display text style size
- **THEN** it computes to 84px at a 16px root

### Requirement: Named text styles

The build SHALL emit, in every style block, `--ds-type-<name>-size`, `-line-height`, `-weight`, `-tracking` and `-family` for `display` (84 / 1.02), `heading-1` (56 / 1.05), `heading-2` (44 / 1.1), `heading-3` (26 / 1.2), `lead` (20 / 1.55), `body` (16 / 1.5), `button` (17 / 1.2), `label` (13 / 1.4, mono), `nav` (14 / 1.4, mono) and `code` (14 / 1.9, mono), referencing the global scale. Display and heading weights SHALL read `--ds-font-display-weight`; `display` tracking SHALL read `--ds-tracking-display` and `label` tracking `--ds-tracking-label`.

#### Scenario: Groovy heading weight

- **GIVEN** `<div data-style="groovy">`
- **WHEN** an element inside reads `--ds-type-heading-1-weight`
- **THEN** it resolves to `700`

#### Scenario: Body in every style

- **WHEN** `--ds-type-body-size` is read in any style
- **THEN** it computes to 16px
