import { css } from "atomico";

// KM radio group: the legend in the mono label style, the options in a wrapping row and
// the helper text below in caption. Error and disabled reach the options (light DOM
// children of the host) through the inherited --_radio-group-* properties.
export const radioGroupStyle = css`
  :host {
    --ds-radio--group-label-color: var(--ds-color-text-label, #8a4a1e);
    --ds-radio--group-helper-color: var(--ds-color-text-secondary, #3b3a38);

    display: block;
  }

  :host([state="error"]) {
    --_radio-group-border: var(--ds-color-error, #9c3b26);
    --ds-radio--group-helper-color: var(--ds-color-error, #9c3b26);
  }

  /* own disabled prop and a disabled fieldset (form-associated :disabled) */
  :host(:disabled),
  :host([disabled]) {
    --_radio-group-bg: var(--ds-color-surface-disabled, #e4ded2);
    --_radio-group-border: var(--ds-color-text-disabled, #7a766e);
    --_radio-group-dot: var(--ds-color-text-disabled, #7a766e);
    --_radio-group-label: var(--ds-color-text-disabled, #7a766e);
    --_radio-group-cursor: not-allowed;
    --ds-radio--group-label-color: var(--ds-color-text-disabled, #7a766e);
    --ds-radio--group-helper-color: var(--ds-color-text-disabled, #7a766e);
  }

  .ds-radio-group {
    display: flex;
    flex-direction: column;
    gap: var(--ds-space-2, 0.5rem);
  }

  .ds-radio-group-label {
    color: var(--ds-radio--group-label-color);
    font-family: var(--ds-type-label-family, "JetBrains Mono", ui-monospace, monospace);
    font-size: var(--ds-type-label-size, 0.8125rem);
    font-weight: var(--ds-type-label-weight, 400);
    line-height: var(--ds-type-label-line-height, 1.4);
    letter-spacing: var(--ds-type-label-tracking, 0.08em);
  }

  .ds-radio-group-options {
    display: flex;
    flex-wrap: wrap;
    gap: var(--ds-space-2, 0.5rem) var(--ds-space-6, 1.5rem);
  }

  .ds-radio-group-helper {
    color: var(--ds-radio--group-helper-color);
    font-family: var(--ds-type-caption-family, "Space Grotesk", system-ui, sans-serif);
    font-size: var(--ds-type-caption-size, 0.8125rem);
    line-height: var(--ds-type-caption-line-height, 1.4);
  }
`;
