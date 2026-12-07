# v2-type-scale Specification

## Purpose

TBD - created by archiving change v2-token-palette-migration. Update Purpose after archive.

## Requirements

### Requirement: v2 type scale tokens available in all build outputs

The Style Dictionary build SHALL produce `--ds-text-xs` through `--ds-text-5xl` (9 steps), `--ds-leading-tight` through `--ds-leading-relaxed` (4 steps), and `--ds-tracking-tighter` through `--ds-tracking-wider` (5 steps) in every style CSS, SCSS, and JS output.

#### Scenario: Type scale in CSS output

- **WHEN** a consumer imports any style CSS file (`terminal.css`, `groovy.css`, `tech.css`, `andalusian.css` or `km.css`)
- **THEN** the variables `--ds-text-xs`, `--ds-text-sm`, `--ds-text-md`, `--ds-text-lg`, `--ds-text-xl`, `--ds-text-2xl`, `--ds-text-3xl`, `--ds-text-4xl`, `--ds-text-5xl` are defined in `:root`

#### Scenario: Leading and tracking tokens in CSS output

- **WHEN** a consumer imports any style CSS file
- **THEN** `--ds-leading-tight`, `--ds-leading-snug`, `--ds-leading-normal`, `--ds-leading-relaxed`, `--ds-tracking-tighter`, `--ds-tracking-tight`, `--ds-tracking-normal`, `--ds-tracking-wide`, `--ds-tracking-wider` are defined in `:root`

#### Scenario: v1 font size tokens coexist

- **WHEN** the v2 type scale tokens are built
- **THEN** the existing `--ds-globals-font-size-*` tokens SHALL still be present (no removal)

### Requirement: v2 type scale values follow the ~1.25 modular ratio

The token values SHALL match: `xs=0.75rem`, `sm=0.875rem`, `md=1rem`, `lg=1.25rem`, `xl=1.5rem`, `2xl=2rem`, `3xl=2.5rem`, `4xl=3.25rem`, `5xl=4.25rem`.

#### Scenario: Base token value

- **WHEN** a consumer reads `--ds-text-md`
- **THEN** the computed value is `1rem` (16px at default browser font size)
