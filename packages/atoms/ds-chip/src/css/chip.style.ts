import { css } from "atomico";

// KM chip: a filter button in mono 13 px on surface-raised with a border-control line and
// the control radius; selected fills with action and shows a leading check; at least
// 44 px high. Hover and press use the band and sunken surfaces, or the computed action
// states when selected.
export const chipStyle = css`
  :host {
    --ds-chip--background: var(--ds-color-surface-raised, #fbf9f4);
    --ds-chip--color: var(--ds-color-text-primary, #17181c);
    --ds-chip--border-color: var(--ds-color-border-control, #17181c);
    --ds-chip--background-selected: var(--ds-color-action, #17181c);
    --ds-chip--color-selected: var(--ds-color-on-action, #f3efe7);
    --ds-chip--radius: var(--ds-radius-control, 0);
    display: inline-flex;
  }

  .ds-chip-wrapper {
    --_chip-bg: var(--ds-chip--background);
    --_chip-fg: var(--ds-chip--color);
    --_chip-border: var(--ds-chip--border-color);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: calc(var(--ds-space-1, 0.25rem) + 2px);
    box-sizing: border-box;
    min-height: 44px;
    width: max-content;
    margin: 0;
    padding: var(--ds-space-2, 0.5rem) var(--ds-space-3, 0.75rem);
    border: var(--ds-border-width, 1.5px) solid var(--_chip-border);
    border-radius: var(--ds-chip--radius);
    background: var(--_chip-bg);
    color: var(--_chip-fg);
    font-family: var(--ds-type-label-family, "JetBrains Mono", ui-monospace, monospace);
    font-size: var(--ds-type-label-size, 0.8125rem);
    font-weight: var(--ds-type-label-weight, 400);
    line-height: var(--ds-type-label-line-height, 1.4);
    cursor: pointer;
    user-select: none;
    transition:
      background-color var(--ds-motion-fast, 160ms) var(--ds-motion-easing, ease),
      color var(--ds-motion-fast, 160ms) var(--ds-motion-easing, ease);
  }

  .ds-chip-wrapper:hover {
    --_chip-bg: var(--ds-color-surface-band, #ece6da);
  }
  .ds-chip-wrapper:active {
    --_chip-bg: var(--ds-color-surface-sunken, #e8e1d3);
  }
  .ds-chip-wrapper.selected {
    --_chip-bg: var(--ds-chip--background-selected);
    --_chip-fg: var(--ds-chip--color-selected);
    --_chip-border: var(--ds-chip--background-selected);
  }
  .ds-chip-wrapper.selected:hover {
    --_chip-bg: var(--ds-color-action-hover, #2c2d32);
    --_chip-border: var(--ds-color-action-hover, #2c2d32);
  }
  .ds-chip-wrapper.selected:active {
    --_chip-bg: var(--ds-color-action-active, #3b3c41);
    --_chip-border: var(--ds-color-action-active, #3b3c41);
  }
  .ds-chip-wrapper:disabled {
    --_chip-bg: var(--ds-color-surface-disabled, #e4ded2);
    --_chip-fg: var(--ds-color-text-disabled, #7a766e);
    --_chip-border: var(--ds-color-text-disabled, #7a766e);
    cursor: not-allowed;
    pointer-events: none;
  }

  .ds-chip-wrapper:focus-visible {
    outline: 2px solid var(--ds-color-focus-ring, #17181c);
    outline-offset: 2px;
  }

  ::slotted(*) {
    color: inherit;
    font: inherit;
    pointer-events: none;
  }
  ::slotted([slot="icon"]) {
    display: inline-flex;
    flex-shrink: 0;
    width: 16px;
    height: 16px;
  }
  /* selected: the check replaces the custom leading icon */
  .selected ::slotted([slot="icon"]) {
    display: none;
  }

  :host([disabled]) {
    cursor: not-allowed;
  }

  @media (prefers-reduced-motion: reduce) {
    .ds-chip-wrapper {
      transition: none;
    }
  }
`;
