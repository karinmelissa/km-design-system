import { css } from "atomico";

// KM checkbox: a square box (the style's check radius) on surface-raised with a
// border-control line; checked and indeterminate fill with action and show the check or
// minus icon in on-action. The box and the label are one control at least 44 px high.
export const checkboxStyle = css`
  :host {
    --ds-checkbox--box-size: 20px;
    --ds-checkbox--box-radius: var(--ds-radius-check, 0);
    --ds-checkbox--box-border-width: var(--ds-border-width, 1.5px);
    --ds-checkbox--box-background: var(--ds-color-surface-raised, #fbf9f4);
    --ds-checkbox--box-border-color: var(--ds-color-border-control, #17181c);
    --ds-checkbox--checked-background: var(--ds-color-action, #17181c);
    --ds-checkbox--checked-color: var(--ds-color-on-action, #f3efe7);
    --ds-checkbox--label-color: var(--ds-color-text-primary, #17181c);
    --ds-checkbox--helper-color: var(--ds-color-text-secondary, #3b3a38);

    display: inline-flex;
    cursor: pointer;
  }

  :host([disabled]) {
    cursor: not-allowed;
    pointer-events: none;
  }

  .ds-checkbox-wrapper {
    /* the current state, set by the state rules below */
    --_checkbox-bg: var(--ds-checkbox--box-background);
    --_checkbox-border: var(--ds-checkbox--box-border-color);
    --_checkbox-mark: var(--ds-checkbox--checked-color);
    --_checkbox-label: var(--ds-checkbox--label-color);
    --_checkbox-helper: var(--ds-checkbox--helper-color);
    display: inline-flex;
    align-items: center;
    gap: var(--ds-space-3, 0.75rem);
    min-height: 44px;
    user-select: none;
    cursor: pointer;
    outline: none;
  }

  .ds-checkbox-wrapper.label-left {
    flex-direction: row-reverse;
  }

  /* hover and press: band surface when empty, the computed action states when filled */
  .ds-checkbox-wrapper:not([aria-disabled="true"]):hover {
    --_checkbox-bg: var(--ds-color-surface-band, #ece6da);
  }
  :host([checked]) .ds-checkbox-wrapper,
  :host([indeterminate]) .ds-checkbox-wrapper {
    --_checkbox-bg: var(--ds-checkbox--checked-background);
    --_checkbox-border: var(--ds-checkbox--checked-background);
  }
  :host([checked]) .ds-checkbox-wrapper:hover,
  :host([indeterminate]) .ds-checkbox-wrapper:not([aria-disabled="true"]):hover {
    --_checkbox-bg: var(--ds-color-action-hover, #2c2d32);
    --_checkbox-border: var(--ds-color-action-hover, #2c2d32);
  }
  :host([checked]) .ds-checkbox-wrapper:not([aria-disabled="true"]):active,
  :host([indeterminate]) .ds-checkbox-wrapper:not([aria-disabled="true"]):active {
    --_checkbox-bg: var(--ds-color-action-active, #3b3c41);
    --_checkbox-border: var(--ds-color-action-active, #3b3c41);
  }
  /* disabled, by the prop or by a disabled fieldset (aria-disabled on the control) */
  :host .ds-checkbox-wrapper[aria-disabled="true"] {
    --_checkbox-bg: var(--ds-color-surface-disabled, #e4ded2);
    --_checkbox-border: var(--ds-color-text-disabled, #7a766e);
    --_checkbox-mark: var(--ds-color-text-disabled, #7a766e);
    --_checkbox-label: var(--ds-color-text-disabled, #7a766e);
    --_checkbox-helper: var(--ds-color-text-disabled, #7a766e);
  }

  .ds-checkbox-box {
    flex-shrink: 0;
    width: var(--ds-checkbox--box-size);
    height: var(--ds-checkbox--box-size);
    box-sizing: border-box;
    display: grid;
    place-content: center;
    border-radius: var(--ds-checkbox--box-radius);
    border: var(--ds-checkbox--box-border-width) solid var(--_checkbox-border);
    background: var(--_checkbox-bg);
    transition:
      background var(--ds-motion-fast, 160ms) var(--ds-motion-easing, ease),
      border-color var(--ds-motion-fast, 160ms) var(--ds-motion-easing, ease);
  }

  .ds-checkbox-icon {
    display: none;
    color: var(--_checkbox-mark);
    /* KM: the check is a 2 px line in every style */
    --ds-icon--stroke-width: 2;
  }
  :host([checked]) .ds-checkbox-icon,
  :host([indeterminate]) .ds-checkbox-icon {
    display: inline-flex;
  }

  .ds-checkbox-wrapper:focus-visible .ds-checkbox-box {
    outline: 2px solid var(--ds-color-focus-ring, #17181c);
    outline-offset: 2px;
  }

  .ds-checkbox-text {
    display: flex;
    flex-direction: column;
    gap: var(--ds-space-1, 0.25rem);
  }

  .ds-checkbox-label {
    color: var(--_checkbox-label);
    font-family: var(--ds-type-body-family, "Space Grotesk", system-ui, sans-serif);
    font-size: var(--ds-type-body-size, 1rem);
    font-weight: var(--ds-type-body-weight, 400);
    line-height: var(--ds-type-body-line-height, 1.5);
  }

  .ds-checkbox-helper {
    color: var(--_checkbox-helper);
    font-family: var(--ds-type-caption-family, "Space Grotesk", system-ui, sans-serif);
    font-size: var(--ds-type-caption-size, 0.8125rem);
    line-height: var(--ds-type-caption-line-height, 1.4);
  }

  .ds-checkbox-text:empty {
    display: none;
  }

  @media (prefers-reduced-motion: reduce) {
    .ds-checkbox-box {
      transition: none;
    }
  }
`;
