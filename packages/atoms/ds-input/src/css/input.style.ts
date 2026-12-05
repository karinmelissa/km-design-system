import { css } from "atomico";

// KM text field: label above (field-label), a box on surface-raised with a border-control
// line and the style's control radius, at least 44 px high; helper text below (caption).
// Error and success colour the border and the helper text; disabled (by the prop or by a
// disabled fieldset, :has(input:disabled)) uses surface-disabled and text-disabled.
export const inputStyle = css`
  :host {
    --ds-input--width: 320px;
    --ds-input--background: var(--ds-color-surface-raised, #fbf9f4);
    --ds-input--border-color: var(--ds-color-border-control, #17181c);
    --ds-input--border-width: var(--ds-border-width, 1.5px);
    --ds-input--radius: var(--ds-radius-control, 0);
    --ds-input--text-color: var(--ds-color-text-primary, #17181c);
    --ds-input--label-color: var(--ds-color-text-primary, #17181c);
    --ds-input--helper-color: var(--ds-color-text-secondary, #3b3a38);
    display: inline-block;
    text-align: left;
  }

  :host([state="error"]) {
    --ds-input--border-color: var(--ds-color-error, #9c3b26);
    --ds-input--helper-color: var(--ds-color-error, #9c3b26);
  }
  :host([state="success"]) {
    --ds-input--border-color: var(--ds-color-success, #4f5a2e);
    --ds-input--helper-color: var(--ds-color-success, #4f5a2e);
  }

  .field {
    display: flex;
    flex-direction: column;
    gap: var(--ds-space-2, 0.5rem);
    width: var(--ds-input--width);
    max-width: 100%;
  }

  .label {
    color: var(--ds-input--label-color);
    font-family: var(--ds-type-field-label-family, "Space Grotesk", system-ui, sans-serif);
    font-size: var(--ds-type-field-label-size, 0.875rem);
    font-weight: var(--ds-type-field-label-weight, 500);
    line-height: var(--ds-type-field-label-line-height, 1.4);
  }

  .box {
    display: flex;
    align-items: center;
    gap: var(--ds-space-2, 0.5rem);
    box-sizing: border-box;
    min-height: 44px;
    padding-inline: var(--ds-space-3, 0.75rem);
    background: var(--ds-input--background);
    border: var(--ds-input--border-width) solid var(--ds-input--border-color);
    border-radius: var(--ds-input--radius);
    transition: border-color var(--ds-motion-fast, 160ms) var(--ds-motion-easing, ease);
  }
  .box:focus-within {
    outline: 2px solid var(--ds-color-focus-ring, #17181c);
    outline-offset: 2px;
  }

  input {
    flex: 1;
    min-width: 0;
    box-sizing: border-box;
    margin: 0;
    padding: calc(var(--ds-space-2, 0.5rem) + 2px) 0;
    border: 0;
    outline: none;
    background: transparent;
    color: var(--ds-input--text-color);
    font-family: var(--ds-type-body-family, "Space Grotesk", system-ui, sans-serif);
    font-size: var(--ds-type-body-size, 1rem);
    font-weight: var(--ds-type-body-weight, 400);
    line-height: var(--ds-type-body-line-height, 1.5);
    text-overflow: ellipsis;
  }
  input::placeholder {
    color: var(--ds-color-text-secondary, #3b3a38);
    opacity: 1;
  }

  ::slotted([slot="start"]),
  ::slotted([slot="end"]) {
    display: inline-flex;
    flex-shrink: 0;
    color: var(--ds-color-text-secondary, #3b3a38);
  }

  .password-toggle {
    all: unset;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    width: 40px;
    height: 40px;
    margin-inline-end: calc(-1 * var(--ds-space-2, 0.5rem));
    cursor: pointer;
    border-radius: var(--ds-input--radius);
    color: var(--ds-color-text-secondary, #3b3a38);
  }
  .password-toggle:focus-visible {
    outline: 2px solid var(--ds-color-focus-ring, #17181c);
    outline-offset: -2px;
  }

  .helper {
    color: var(--ds-input--helper-color);
    font-family: var(--ds-type-caption-family, "Space Grotesk", system-ui, sans-serif);
    font-size: var(--ds-type-caption-size, 0.8125rem);
    line-height: var(--ds-type-caption-line-height, 1.4);
  }

  /* disabled: the helper text stays readable, it may say why the field is off */
  .box:has(input:disabled) {
    background: var(--ds-color-surface-disabled, #e4ded2);
    border-color: var(--ds-color-text-disabled, #7a766e);
    cursor: not-allowed;
  }
  .field:has(input:disabled) .label,
  .box:has(input:disabled) input,
  .box:has(input:disabled) input::placeholder,
  .box:has(input:disabled) .password-toggle {
    color: var(--ds-color-text-disabled, #7a766e);
    cursor: not-allowed;
  }

  @media (prefers-reduced-motion: reduce) {
    .box {
      transition: none;
    }
  }
`;
