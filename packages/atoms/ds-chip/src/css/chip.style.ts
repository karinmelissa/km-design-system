import { css } from "atomico";

// Colours point at the v2 semantic roles (theme1 light value as fallback). States:
// default tinted, hover a stronger tint, selected and pressed filled with the
// action colour, selected + hover the hover action colour.
export const chipStyle = css`
  :host {
    /* default */
    --ds-chip--background: var(--ds-color-action-subtle, #e7f1fc);
    --ds-chip--icon-color: var(--ds-color-action, #17559b);
    --ds-chip--label-color: var(--ds-color-action, #17559b);
    --ds-chip--skip-color: var(--ds-color-action, #17559b);
    /* selected */
    --ds-chip--background-selected: var(--ds-color-action, #17559b);
    --ds-chip--background-selected-hover: var(--ds-color-action-hover, #124177);
    --ds-chip--icon-color-selected: var(--ds-color-on-action, #ffffff);
    --ds-chip--label-color-selected: var(--ds-color-on-action, #ffffff);
    --ds-chip--skip-color-selected: var(--ds-color-on-action, #ffffff);
    /* hover */
    --ds-chip--background-hover: color-mix(
      in srgb,
      var(--ds-color-action, #17559b) 22%,
      var(--ds-color-surface, #ffffff)
    );
    --ds-chip--icon-color-hover: var(--ds-color-action, #17559b);
    --ds-chip--label-color-hover: var(--ds-color-action, #17559b);
    --ds-chip--skip-color-hover: var(--ds-color-action, #17559b);
    /* pressed */
    --ds-chip--background-pressed: var(--ds-color-action-active, #0d2f57);
    --ds-chip--icon-color-pressed: var(--ds-color-on-action, #ffffff);
    --ds-chip--label-color-pressed: var(--ds-color-on-action, #ffffff);
    --ds-chip--skip-color-pressed: var(--ds-color-on-action, #ffffff);
    /* disabled */
    --ds-chip--background-disabled: var(--ds-color-surface-sunken, #e4e2dd);
    --ds-chip--icon-color-disabled: var(--ds-color-text-disabled, #afaaa3);
    --ds-chip--label-color-disabled: var(--ds-color-text-disabled, #afaaa3);
    --ds-chip--skip-color-disabled: var(--ds-color-text-disabled, #afaaa3);
    /* focused */
    --ds-chip--border-primary-focused: var(--ds-color-focus-ring, #226bc0);
    /* label */
    --ds-chip--label-font-family: var(--ds-globals-font-family-primary);
    --ds-chip--label-font-size: var(--ds-globals-font-size-14);
    --ds-chip--label-font-weight: var(--ds-globals-font-weight-semibold-600);
    --ds-chip--label-line-height: var(--ds-globals-font-line-height-24);
  }

  .ds-chip-wrapper {
    /* the current state's colours, set by the state rules below */
    --_bg: var(--ds-chip--background);
    --_label: var(--ds-chip--label-color);
    --_icon: var(--ds-chip--icon-color);
    --_skip: var(--ds-chip--skip-color);
    display: inline-flex;
    margin: 0;
    border: 0;
    font: inherit;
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
    --_bg: var(--ds-chip--background-hover);
    --_label: var(--ds-chip--label-color-hover);
    --_icon: var(--ds-chip--icon-color-hover);
    --_skip: var(--ds-chip--skip-color-hover);
  }

  .ds-chip-wrapper.selected {
    --_bg: var(--ds-chip--background-selected);
    --_label: var(--ds-chip--label-color-selected);
    --_icon: var(--ds-chip--icon-color-selected);
    --_skip: var(--ds-chip--skip-color-selected);
  }

  .ds-chip-wrapper.selected:hover {
    --_bg: var(--ds-chip--background-selected-hover);
  }

  .ds-chip-wrapper:active {
    --_bg: var(--ds-chip--background-pressed);
    --_label: var(--ds-chip--label-color-pressed);
    --_icon: var(--ds-chip--icon-color-pressed);
    --_skip: var(--ds-chip--skip-color-pressed);
  }

  .ds-chip-wrapper.disabled {
    --_bg: var(--ds-chip--background-disabled);
    --_label: var(--ds-chip--label-color-disabled);
    --_icon: var(--ds-chip--icon-color-disabled);
    --_skip: var(--ds-chip--skip-color-disabled);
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
    font-family: var(--ds-chip--label-font-family);
    font-size: var(--ds-chip--label-font-size);
    font-style: normal;
    font-weight: var(--ds-chip--label-font-weight);
    line-height: var(--ds-chip--label-line-height);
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
    outline: 4px solid var(--ds-chip--border-primary-focused);
    border: none;
  }

  :host([disabled]) {
    cursor: not-allowed;
  }
`;
