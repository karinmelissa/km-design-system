# v2-gradient-tokens Specification

## Purpose

TBD - created by archiving change v2-token-palette-migration. Update Purpose after archive.

## Requirements

### Requirement: OKLCH brand gradient tokens available in all build outputs

The Style Dictionary build SHALL produce nine `--ds-gradient-*` tokens in every per-theme CSS, SCSS, and JS output: `--ds-gradient-blue-magenta`, `--ds-gradient-blue-teal`, `--ds-gradient-orange-teal`, `--ds-gradient-orange-magenta`, `--ds-gradient-rainbow`, `--ds-gradient-blue-magenta-h`, `--ds-gradient-blue-teal-h`, `--ds-gradient-orange-teal-h`, `--ds-gradient-orange-magenta-h`.

#### Scenario: Gradient tokens in CSS output

- **WHEN** a consumer imports any per-theme CSS file
- **THEN** `--ds-gradient-blue-magenta` and the other eight gradient tokens are defined in `:root` with `linear-gradient(in oklch …)` values

#### Scenario: v1 gradient tokens coexist

- **WHEN** the v2 gradient tokens are added
- **THEN** the existing `--ds-globals-gradient-*` tokens (purpleblue, purplered) SHALL still be present and unchanged

### Requirement: Gradient values interpolate in OKLCH color space

All `--ds-gradient-*` values SHALL use the `in oklch` interpolation hint in the `linear-gradient()` function so hue transitions are perceptually smooth without gray midpoints.

#### Scenario: Gradient declaration format

- **WHEN** a consumer reads `--ds-gradient-blue-magenta`
- **THEN** the value contains the string `in oklch` (e.g., `linear-gradient(in oklch 135deg, …)`)

### Requirement: Gradient color stops use inline OKLCH values

Because the `--ds-c-*-500` primitive variables are not part of the Style Dictionary source, gradient stop colors SHALL be defined as inline OKLCH literals in the JSON token values (not as `{ds.c.blue.500}` references).

#### Scenario: Gradient stop resolution at parse time

- **WHEN** the CSS file is loaded by a browser
- **THEN** gradient color stops resolve without requiring any additional CSS variable to be defined
