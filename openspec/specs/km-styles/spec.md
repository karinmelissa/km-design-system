# km-styles Specification

## Purpose

The four KM styles (terminal, groovy, tech, andalusian) in light and dark, selected with `data-style` and `data-mode`.

## Requirements

### Requirement: Four KM styles from JSON sources

ds-tokens SHALL build the styles `terminal`, `groovy`, `tech` and `andalusian` from `tokens/themes/<style>/` (`primitives.json`, `light.json`, `dark.json`, `shape.json`). Primitive colours SHALL carry KM's exact hex values. No `--ds-primary-color-*` token and no `tokens/brandsColors/` source SHALL remain.

#### Scenario: Exact KM value

- **GIVEN** `terminal.css` is loaded and no attribute is set
- **WHEN** an element reads `--ds-color-accent-1`
- **THEN** it resolves to `#B5652B`

#### Scenario: Brand scale removed

- **WHEN** the build output is searched for `--ds-primary-color-`
- **THEN** there is no match

### Requirement: Style and mode selected by two attributes

Each style file SHALL declare every token of a style in one `[data-style="<style>"]` block (Terminal also on `:root`), with each colour role as `light-dark(<light>, <dark>)` (a single value when both are equal). `data-mode="light"` and `data-mode="dark"` SHALL set `color-scheme`, and `:root` SHALL default to `color-scheme: light dark` so the OS preference applies without the attribute. `data-style` and `data-mode` SHALL work on any element, the nearest ancestor winning.

#### Scenario: Style switch without reload

- **GIVEN** `km.css` is loaded and `<html data-style="terminal">`
- **WHEN** the attribute changes to `data-style="groovy"`
- **THEN** `--ds-color-surface` on `<body>` resolves to `#F4EBDD` with no stylesheet request

#### Scenario: Nested style

- **GIVEN** a Terminal page with `<section data-style="tech">`
- **WHEN** an element inside the section reads `--ds-color-action`
- **THEN** it resolves to the Tech light value `#15171A`

#### Scenario: Nested dark mode

- **GIVEN** `<html data-style="groovy" data-mode="light">` and `<div data-mode="dark">` inside it
- **WHEN** an element inside the div reads `--ds-color-surface`
- **THEN** it resolves to the Groovy dark value `#1B1A24`

#### Scenario: System dark mode

- **GIVEN** the OS prefers dark and no `data-mode` is set
- **WHEN** `<html data-style="andalusian">` reads `--ds-color-surface`
- **THEN** it resolves to `#1A2030`

### Requirement: Build outputs and exports

The build SHALL write `terminal.css`, `groovy.css`, `tech.css`, `andalusian.css` and `km.css` (the four together), plus one SCSS file per style with its light values. `package.json` SHALL export them as `./<style>Css`, `./kmCss` and `./<style>Scss`; `./theme1Css` … `./theme4Css` and `./theme1Scss` … `./theme4Scss` SHALL remain for this major as aliases of Terminal; `./v2` and `./v2/*` SHALL be removed.

#### Scenario: Alias export

- **WHEN** a consumer imports `@karinmelissa/ds-tokens/theme1Css`
- **THEN** it receives the Terminal CSS, including both modes

#### Scenario: v2 export removed

- **WHEN** a consumer imports `@karinmelissa/ds-tokens/v2/semantic`
- **THEN** the import fails to resolve
