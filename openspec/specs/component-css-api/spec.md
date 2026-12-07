# component-css-api Specification

## Purpose

The public CSS custom properties of each component (`--ds-<name>--<property>`, documented with `@cssprop`) and the private `--_<name>-*` helpers.

## Requirements

### Requirement: Documented public custom properties

Each public custom property a component declares (`--ds-<name>--<property>`) SHALL be documented with an `@cssprop --ds-<name>--<property> - <description>` tag in the component's JSDoc. The Custom Elements Manifest SHALL list exactly the documented properties, with their descriptions. `check:components` SHALL fail when a declared public property has no `@cssprop`.

#### Scenario: Undocumented property

- **WHEN** a component's styles declare `--ds-chip--gap` and no `@cssprop --ds-chip--gap` exists
- **THEN** `pnpm run check:components` fails naming the property

#### Scenario: Manifest

- **WHEN** `pnpm run cem` runs after a build
- **THEN** `custom-elements.json` of ds-button lists the `@cssprop` names of Button with their descriptions and no private helper

### Requirement: Private helpers

Custom properties a component uses only internally SHALL be named `--_<name>-<what>`, where `<name>` is the tag without `ds-`. They SHALL NOT appear in the manifest or the README.

#### Scenario: Private helper accepted

- **WHEN** ds-button declares `--_button-bg` inside its shadow styles
- **THEN** `pnpm run check:components` passes

### Requirement: Static styles

A component SHALL NOT render a `<style>` element whose content depends on its props. Variants, states and types SHALL be expressed as static rules on reflected host attributes.

#### Scenario: Changing the variant

- **WHEN** a button's `variant` changes from `primary` to `cta-2`
- **THEN** its shadow root contains no `<style>` element and the button shows the `cta-2` colours
