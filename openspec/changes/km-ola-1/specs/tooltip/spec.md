## ADDED Requirements

### Requirement: Tooltip API

`<ds-tooltip>` SHALL have these props: `text` (String, `""`), `placement` (`"top" | "bottom" | "start" | "end"`, `"top"`, reflected), `delay` (Number, ms, `300`), `open` (Boolean, `false`, reflected, read-only in practice: set by the component). Default slot: the trigger, one focusable element. No events. Public CSS custom properties are documented with `@cssprop`.

#### Scenario: Default props

- **WHEN** `<ds-tooltip text="Abre GitHub"><ds-button>…</ds-button></ds-tooltip>` renders
- **THEN** `placement` is `"top"`, `open` is `false` and the bubble is hidden

### Requirement: Tooltip disclosure

The bubble SHALL open `delay` ms after the pointer enters the trigger or the trigger receives focus, and close when the pointer leaves both trigger and bubble, when the trigger loses focus, or when the user presses Escape. It SHALL stay open while the pointer is over the bubble (WCAG 1.4.13).

#### Scenario: Focus opens, Escape closes

- **WHEN** the trigger receives keyboard focus and 300 ms pass
- **THEN** `open` is `true`; **AND WHEN** the user presses Escape **THEN** `open` is `false` and focus stays on the trigger

#### Scenario: Hoverable

- **WHEN** the tooltip is open and the pointer moves from the trigger onto the bubble
- **THEN** it stays open

### Requirement: Tooltip accessible description

The tooltip SHALL describe its trigger to assistive technology even though the bubble lives in its shadow root: it sets `aria-description` = `text` on the first slotted element, updates it when `text` changes and removes it when the tooltip disconnects. The bubble SHALL have `role="tooltip"` and `aria-hidden="true"` so the text is not read twice.

#### Scenario: Description on the trigger

- **WHEN** `<ds-tooltip text="Abre GitHub">` wraps a button
- **THEN** the button has `aria-description="Abre GitHub"`

#### Scenario: Cleanup

- **WHEN** the tooltip is removed from the document
- **THEN** the button no longer has `aria-description`

### Requirement: Tooltip KM look

The bubble SHALL use `--ds-color-surface-inverse` background and `--ds-color-text-inverse` text, the `label` text style at 12 px without uppercase, 6 × 10 px padding, `--ds-radius-badge`, no shadow, and a 6 px square arrow rotated 45° pointing at the trigger. It SHALL contain no actions or links.

#### Scenario: Placement bottom

- **WHEN** `placement="bottom"` and the tooltip opens
- **THEN** the bubble sits below the trigger with the arrow pointing up
