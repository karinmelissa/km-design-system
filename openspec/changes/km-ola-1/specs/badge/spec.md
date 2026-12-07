## ADDED Requirements

### Requirement: Badge API

`<ds-badge>` SHALL have these props: `variant` (`"neutral" | "cta-1" | "cta-2" | "cta-3" | "info" | "success" | "warning" | "error"`, `"neutral"`, reflected). Default slot: the text. No events. Public CSS custom properties are documented with `@cssprop`.

#### Scenario: Default variant

- **WHEN** `<ds-badge>Nuevo</ds-badge>` renders
- **THEN** `variant` is `"neutral"` and the text shows uppercased

### Requirement: Badge KM look

The badge SHALL use the `label` text style (mono, uppercase by CSS with the label tracking), 4 × 10 px padding and `--ds-radius-badge`. `neutral`: transparent with a `--ds-border-width` border in `--ds-color-border` and `--ds-color-text-primary` text. `cta-N`: `--ds-color-cta-N` background and `--ds-color-on-cta-N` text. A state variant: `--ds-color-<state>-subtle` background and `--ds-color-<state>` text. It SHALL not be focusable nor carry a role.

#### Scenario: State variant colours

- **WHEN** `<ds-badge variant="success">` renders
- **THEN** its background is `--ds-color-success-subtle` and its text `--ds-color-success`

#### Scenario: Accessible text keeps its case

- **WHEN** the slot text is `Publicado`
- **THEN** the light-DOM text remains `Publicado` (the uppercase is visual only)
