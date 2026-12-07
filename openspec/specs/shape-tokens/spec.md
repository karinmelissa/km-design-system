# shape-tokens Specification

## Purpose

The per-style shape tokens: radii, border width, icon stroke and motion.

## Requirements

### Requirement: Shape layer per style

Each style SHALL define `--ds-radius-control`, `--ds-radius-container`, `--ds-radius-check`, `--ds-radius-badge`, `--ds-radius-round`, `--ds-border-width`, `--ds-icon-stroke`, `--ds-icon-cap`, `--ds-icon-join`, `--ds-font-display-weight`, `--ds-tracking-display`, `--ds-tracking-label`, `--ds-motion-fast`, `--ds-motion-base` and `--ds-motion-easing`, with these values:

| Token                    | Terminal                     | Groovy                            | Tech                       | Andalusian                       |
| ------------------------ | ---------------------------- | --------------------------------- | -------------------------- | -------------------------------- |
| radius-control           | 0                            | 999px                             | 6px                        | 0                                |
| radius-container         | 0                            | 20px                              | 8px                        | 0                                |
| radius-check             | 0                            | 6px                               | 4px                        | 0                                |
| radius-badge             | 0                            | 999px                             | 4px                        | 0                                |
| radius-round             | 50%                          | 50%                               | 50%                        | 50%                              |
| border-width             | 1.5px                        | 2px                               | 1px                        | 1.5px                            |
| icon-stroke / cap / join | 1.5 square miter             | 2 round round                     | 1.25 square miter          | 1.5 square miter                 |
| font-display-weight      | 500                          | 700                               | 500                        | 500                              |
| tracking-display / label | -0.035em / 0.08em            | -0.03em / 0.06em                  | -0.02em / 0.04em           | -0.03em / 0.1em                  |
| motion-fast / base       | 160ms / 200ms                | 220ms / 280ms                     | 120ms / 160ms              | 180ms / 240ms                    |
| motion-easing            | cubic-bezier(0.4, 0, 0.2, 1) | cubic-bezier(0.34, 1.56, 0.64, 1) | cubic-bezier(0.2, 0, 0, 1) | cubic-bezier(0.25, 0.8, 0.25, 1) |

Shape tokens SHALL NOT change with `data-mode`.

#### Scenario: Groovy control radius

- **GIVEN** `km.css` and `<div data-style="groovy">`
- **WHEN** an element inside reads `--ds-radius-control`
- **THEN** it resolves to `999px`

#### Scenario: Shape unchanged in dark mode

- **GIVEN** `<html data-style="tech" data-mode="dark">`
- **WHEN** `--ds-border-width` is read
- **THEN** it resolves to `1px`, the same as in light mode

### Requirement: New global steps

The globals SHALL add border radius `75` (0.375rem) and `full` (999px), stroke `1-5` (1.5px), spacing `900` (72px) and `1100` (88px). Existing global token names SHALL keep their values.

#### Scenario: Existing step kept

- **WHEN** a consumer reads `--ds-globals-border-radius-400`
- **THEN** it has the same value as in ds-tokens 1.3.0
