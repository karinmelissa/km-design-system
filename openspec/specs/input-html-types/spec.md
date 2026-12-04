# input-html-types Specification

## Purpose

TBD - created by archiving change fase-10-arreglos-2x. Update Purpose after archive.

## Requirements

### Requirement: HTML value sets

ds-input's prop types SHALL accept exactly the HTML values it forwards: `type` `"text" | "password" | "email" | "number" | "search" | "tel" | "url"`; `inputMode` `"none" | "text" | "decimal" | "numeric" | "tel" | "search" | "email" | "url"`; `autocapitalize` `"none" | "off" | "on" | "sentences" | "words" | "characters"`; `autocomplete` the WHATWG autofill field names in common use (including `email`, `username`, `tel`, `url`, `bday`, `new-password`, `current-password`, `one-time-code`, `street-address`, `postal-code`, `country`) plus `"on"` and `"off"`. These SHALL appear in `custom-elements.json` and in the `./jsx` types.

#### Scenario: React JSX types accept valid values

- **WHEN** a React 19 component renders `<ds-input type="email" inputMode="email" autocomplete="email" autocapitalize="sentences" />`
- **THEN** `pnpm run check:jsx-types` compiles it without errors

#### Scenario: Email field validity

- **GIVEN** `<ds-input name="mail" type="email">` with value `abc`
- **THEN** the element's `validity.typeMismatch` is `true`

### Requirement: Native input event reaches the host

ds-input SHALL NOT stop the native `input` event of its inner field: the event SHALL reach listeners on the host and its ancestors (retargeted to the host), followed by `ds-input` with the text as `detail`.

#### Scenario: Listening to input

- **GIVEN** a listener for `input` on a `<form>` containing a ds-input
- **WHEN** the user types one character
- **THEN** the listener runs once with `event.target` equal to the ds-input element
