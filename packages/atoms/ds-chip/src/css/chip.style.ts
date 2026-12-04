import { css } from "atomico";

// Colours point at the v2 semantic roles (theme1 light value as fallback). States:
// default tinted, hover a stronger tint, selected and pressed filled with the
// action colour, selected + hover the hover action colour.
export const chipStyle = css`
  :host {
    /* default */
    --ds-chips-background: var(--ds-color-action-subtle, #e7f1fc);
    --ds-chips-icon-color: var(--ds-color-action, #17559b);
    --ds-chips-label-color: var(--ds-color-action, #17559b);
    --ds-chips-skip-color: var(--ds-color-action, #17559b);
    /* selected */
    --ds-chips-background-selected: var(--ds-color-action, #17559b);
    --ds-chips-background-selected-hover: var(--ds-color-action-hover, #124177);
    --ds-chips-icon-color-selected: var(--ds-color-on-action, #ffffff);
    --ds-chips-label-color-selected: var(--ds-color-on-action, #ffffff);
    --ds-chips-skip-color-selected: var(--ds-color-on-action, #ffffff);
    /* hover */
    --ds-chips-background-hover: color-mix(
      in srgb,
      var(--ds-color-action, #17559b) 22%,
      var(--ds-color-surface, #ffffff)
    );
    --ds-chips-icon-color-hover: var(--ds-color-action, #17559b);
    --ds-chips-label-color-hover: var(--ds-color-action, #17559b);
    --ds-chips-skip-color-hover: var(--ds-color-action, #17559b);
    /* pressed */
    --ds-chips-background-pressed: var(--ds-color-action-active, #0d2f57);
    --ds-chips-icon-color-pressed: var(--ds-color-on-action, #ffffff);
    --ds-chips-label-color-pressed: var(--ds-color-on-action, #ffffff);
    --ds-chips-skip-color-pressed: var(--ds-color-on-action, #ffffff);
    /* disabled */
    --ds-chips-background-disabled: var(--ds-color-surface-sunken, #e4e2dd);
    --ds-chips-icon-color-disabled: var(--ds-color-text-disabled, #afaaa3);
    --ds-chips-label-color-disabled: var(--ds-color-text-disabled, #afaaa3);
    --ds-chips-skip-color-disabled: var(--ds-color-text-disabled, #afaaa3);
    /* focused */
    --ds-chips-border-primary-focused: var(--ds-color-focus-ring, #226bc0);
    /* label */
    --ds-chips-label-font-family: var(--ds-globals-font-family-primary);
    --ds-chips-label-font-size: var(--ds-globals-font-size-14);
    --ds-chips-label-font-weight: var(--ds-globals-font-weight-semibold-600);
    --ds-chips-label-line-height: var(--ds-globals-font-line-height-24);
  }

  .ds-chip-wrapper {
    /* the current state's colours, set by the state rules below */
    --_bg: var(--ds-chips-background);
    --_label: var(--ds-chips-label-color);
    --_icon: var(--ds-chips-icon-color);
    --_skip: var(--ds-chips-skip-color);
    display: inline-flex;
    padding: 4px 8px;
    justify-content: center;
    align-items: center;
    width: max-content;
    cursor: pointer;
    pointer-events: all;
    gap: 8px;
    user-select: none;
    border-radius: var(--ds-globals-border-radius-250, 20px);
    background: var(--_bg);
  }

  .ds-chip-wrapper:hover {
    --_bg: var(--ds-chips-background-hover);
    --_label: var(--ds-chips-label-color-hover);
    --_icon: var(--ds-chips-icon-color-hover);
    --_skip: var(--ds-chips-skip-color-hover);
  }

  .ds-chip-wrapper.selected {
    --_bg: var(--ds-chips-background-selected);
    --_label: var(--ds-chips-label-color-selected);
    --_icon: var(--ds-chips-icon-color-selected);
    --_skip: var(--ds-chips-skip-color-selected);
  }

  .ds-chip-wrapper.selected:hover {
    --_bg: var(--ds-chips-background-selected-hover);
  }

  .ds-chip-wrapper:active {
    --_bg: var(--ds-chips-background-pressed);
    --_label: var(--ds-chips-label-color-pressed);
    --_icon: var(--ds-chips-icon-color-pressed);
    --_skip: var(--ds-chips-skip-color-pressed);
  }

  .ds-chip-wrapper.disabled {
    --_bg: var(--ds-chips-background-disabled);
    --_label: var(--ds-chips-label-color-disabled);
    --_icon: var(--ds-chips-icon-color-disabled);
    --_skip: var(--ds-chips-skip-color-disabled);
    pointer-events: none;
    cursor: not-allowed;
  }

  /* remove button: the close icon takes its colour */
  .ds-chip-x-button {
    margin: 0;
    padding: 0;
    border: none;
    border-radius: 0;
    background-color: transparent;
    cursor: pointer;
    outline: none;
    display: flex;
    width: 16px;
    height: 16px;
    justify-content: center;
    align-items: center;
    color: var(--_skip);
  }

  ::slotted(*),
  .ds-chip-slot-label {
    color: var(--_label);
    pointer-events: none;
    display: block;
    font-family: var(--ds-chips-label-font-family);
    font-size: var(--ds-chips-label-font-size);
    font-style: normal;
    font-weight: var(--ds-chips-label-font-weight);
    line-height: var(--ds-chips-label-line-height);
    user-select: none;
  }

  ::slotted([slot="icon"]) {
    width: 16px;
    height: 16px;
    line-height: normal;
    font-size: 1rem;
    display: flex;
    text-align: center;
    align-self: center;
    justify-content: center;
    flex-shrink: 0;
    color: var(--_icon) !important;
    fill: var(--_icon) !important;
  }

  /* focused */
  .ds-chip-wrapper:target,
  .ds-chip-wrapper:focus-visible {
    border-radius: 20px;
    outline: 4px solid var(--ds-chips-border-primary-focused);
    border: none;
  }

  :host([disabled]) {
    cursor: not-allowed;
  }
`;
