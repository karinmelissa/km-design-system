## ADDED Requirements

### Requirement: Switch API

`<ds-switch>` SHALL have these props: `checked` (Boolean, `false`, reflected), `disabled` (Boolean, `false`, reflected), `name` (String, `""`), `value` (String, `"on"`), `label` (String, `""`), `ariaLabel` (String, `""`, used when there is no visible label), `size` (`"md" | "sm"`, `"md"`, reflected). Slots: `start` and `end` for icons beside the track. Event: `ds-change` with detail `{ checked: boolean; value: string; name: string }`, bubbling and composed. Public CSS custom properties are documented with `@cssprop`.

#### Scenario: Default props

- **WHEN** `<ds-switch>` renders without attributes
- **THEN** `checked` is `false`, `size` is `"md"` and the control has `role="switch"` and `aria-checked="false"`

#### Scenario: Toggle by click and keyboard

- **WHEN** the user clicks the label, or focuses the control and presses Space
- **THEN** `checked` becomes `true`, `aria-checked="true"` and `ds-change` fires with `{ checked: true }`

### Requirement: Switch form participation

`<ds-switch>` SHALL be form-associated like ds-checkbox: it submits `name=value` while checked and nothing while unchecked, restores its initial state on form reset and is disabled by an ancestor `<fieldset disabled>`.

#### Scenario: Submit while on

- **WHEN** a form with `<ds-switch name="news" checked>` is submitted
- **THEN** the form data contains `news=on`

### Requirement: Switch KM look

The switch SHALL use a track: `md` 44 × 24 px with a 16 px thumb, `sm` 36 × 20 px with a 12 px thumb, both with `--ds-radius-control`. Off: track `--ds-color-surface-raised` with a `--ds-border-width` border and thumb in `--ds-color-border-control`. On: track `--ds-color-action`, thumb `--ds-color-on-action`, at the end. Disabled: track `--ds-color-surface-disabled`, border and thumb `--ds-color-text-disabled`. The thumb moves with `--ds-motion-fast` and `--ds-motion-easing`, and without transition under `prefers-reduced-motion: reduce`. The whole row is at least 44 px high; focus shows the 2 px focus-ring outline offset by 2 px.

#### Scenario: Reduced motion

- **WHEN** the user prefers reduced motion and toggles the switch
- **THEN** the thumb's computed `transition-duration` is `0s`
