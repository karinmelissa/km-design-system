import { css } from "atomico";

// KM select: the anatomy of ds-input (label above in field-label, a 44 px box on
// surface-raised with a border-control line and the control radius, helper text below in
// caption) and a list on surface-raised with a border line and the container radius.
export const selectStyle = css`
  :host {
    --ds-select--width: 320px;
    --ds-select--background: var(--ds-color-surface-raised, #fbf9f4);
    --ds-select--border-color: var(--ds-color-border-control, #17181c);
    --ds-select--border-width: var(--ds-border-width, 1.5px);
    --ds-select--radius: var(--ds-radius-control, 0);
    --ds-select--text-color: var(--ds-color-text-primary, #17181c);
    --ds-select--label-color: var(--ds-color-text-primary, #17181c);
    --ds-select--helper-color: var(--ds-color-text-secondary, #3b3a38);
    --ds-select--list-background: var(--ds-color-surface-raised, #fbf9f4);
    --ds-select--option-background-hover: var(--ds-color-surface-band, #ece6da);
    position: relative;
    display: inline-flex;
    flex-direction: column;
    gap: var(--ds-space-2, 0.5rem);
    width: var(--ds-select--width);
    max-width: 100%;
    text-align: left;
  }

  :host([state="error"]) {
    --ds-select--border-color: var(--ds-color-error, #9c3b26);
    --ds-select--helper-color: var(--ds-color-error, #9c3b26);
  }

  .label {
    color: var(--ds-select--label-color);
    font-family: var(--ds-type-field-label-family, "Space Grotesk", system-ui, sans-serif);
    font-size: var(--ds-type-field-label-size, 0.875rem);
    font-weight: var(--ds-type-field-label-weight, 500);
    line-height: var(--ds-type-field-label-line-height, 1.4);
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
  }

  .input-wrapper {
    position: relative;
    width: 100%;
  }

  input {
    anchor-name: --ds-select--anchor;
    box-sizing: border-box;
    width: 100%;
    min-height: 44px;
    margin: 0;
    /* KM: the text keeps 40 px clear of the chevron */
    padding: calc(var(--ds-space-2, 0.5rem) + 2px) 40px calc(var(--ds-space-2, 0.5rem) + 2px)
      var(--ds-space-3, 0.75rem);
    background: var(--ds-select--background);
    border: var(--ds-select--border-width) solid var(--ds-select--border-color);
    border-radius: var(--ds-select--radius);
    outline: none;
    color: var(--ds-color-text-secondary, #3b3a38);
    font-family: var(--ds-type-body-family, "Space Grotesk", system-ui, sans-serif);
    font-size: var(--ds-type-body-size, 1rem);
    font-weight: var(--ds-type-body-weight, 400);
    line-height: var(--ds-type-body-line-height, 1.5);
    text-align: left;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
    cursor: pointer;
    transition: border-color var(--ds-motion-fast, 160ms) var(--ds-motion-easing, ease);
  }
  input[type="text"] {
    cursor: text;
  }
  input::placeholder {
    color: var(--ds-color-text-secondary, #3b3a38);
    opacity: 1;
  }
  input.has-value,
  input[type="text"] {
    color: var(--ds-select--text-color);
  }
  input:focus-visible,
  input.isOpen {
    outline: 2px solid var(--ds-color-focus-ring, #17181c);
    outline-offset: 2px;
  }

  .icon {
    position: absolute;
    top: 50%;
    right: var(--ds-space-3, 0.75rem);
    translate: 0 -50%;
    color: var(--ds-select--text-color);
    cursor: pointer;
    transition: transform var(--ds-motion-fast, 160ms) var(--ds-motion-easing, ease);
  }

  .helper-text {
    color: var(--ds-select--helper-color);
    font-family: var(--ds-type-caption-family, "Space Grotesk", system-ui, sans-serif);
    font-size: var(--ds-type-caption-size, 0.8125rem);
    line-height: var(--ds-type-caption-line-height, 1.4);
  }

  .options-list {
    z-index: 1;
    box-sizing: border-box;
    margin: 0;
    padding: 0;
    list-style: none;
    overflow-y: auto;
    background: var(--ds-select--list-background);
    color: var(--ds-select--text-color);
    border: var(--ds-select--border-width) solid var(--ds-color-border, #17181c);
    border-radius: var(--ds-radius-container, 0);
  }
  .options-list:has(> :nth-child(n + 5)) {
    max-height: 250px;
  }
  /* Without anchor positioning: absolutely under the combobox */
  .options-list.fallback {
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
  }
  .options-list.fallback:not(.open) {
    display: none;
  }
  /* Top-layer popover anchored to the combobox; flips above when there is no room below */
  .options-list.anchored {
    inset: auto;
    margin: 0;
    position-anchor: --ds-select--anchor;
    position-area: block-end span-inline-end;
    position-try-fallbacks: flip-block;
    width: anchor-size(width);
    max-height: 250px;
  }
  .options-list > ds-select-option + ds-select-option {
    border-top: var(--ds-select--border-width) solid var(--ds-color-border, #17181c);
  }

  /* disabled (by the prop or a disabled fieldset): surface-disabled and text-disabled */
  input:disabled {
    background: var(--ds-color-surface-disabled, #e4ded2);
    border-color: var(--ds-color-text-disabled, #7a766e);
    color: var(--ds-color-text-disabled, #7a766e);
    cursor: not-allowed;
  }
  input:disabled::placeholder {
    color: var(--ds-color-text-disabled, #7a766e);
  }
  :host(:has(input:disabled)) .label,
  .input-wrapper:has(input:disabled) .icon {
    color: var(--ds-color-text-disabled, #7a766e);
    cursor: not-allowed;
  }

  @media (prefers-reduced-motion: reduce) {
    input,
    .icon {
      transition: none;
    }
  }
`;
