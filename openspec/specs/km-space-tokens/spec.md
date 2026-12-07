# km-space-tokens Specification

## Purpose

The `--ds-space-*` spacing scale that components read.

## Requirements

### Requirement: Spacing tokens

Every style block SHALL declare KM's spacing scale `--ds-space-{1,2,3,4,6,8,12,18,22}` (4, 8, 12, 16, 24, 32, 48, 72 and 88 px), each pointing at the matching global spacing step.

#### Scenario: Space 3

- **WHEN** an element inside any style reads `var(--ds-space-3)`
- **THEN** it resolves to 12px (0.75rem)

### Requirement: Form text styles

Every style block SHALL declare the text styles `field-label` (14 px, line height 1.4, weight 500, sans) and `caption` (13 px, line height 1.4, weight 400, sans) as `--ds-type-<name>-{size,line-height,weight,tracking,family}`.

#### Scenario: Caption

- **WHEN** an element reads `var(--ds-type-caption-size)`
- **THEN** it resolves to 13px (0.8125rem)
