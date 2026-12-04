import { css } from "atomico";

export const selectHostVartStyle = css`
  :host {
    position: relative;
    align-self: flex-end;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    align-content: flex-start;
    text-align: left;
    width: -webkit-fill-available;
    min-width: 320px;
    /* label */
    --ds-select--label-color: var(--ds-color-text-secondary, #5e5a55);
    /* helper */
    --ds-select--helper-color: var(--ds-color-text-secondary, #5e5a55);
    /* placeholder */
    --ds-select--placeholder-color: var(--ds-color-text-secondary, #5e5a55);
    /* input */
    --ds-select--input-color: var(--ds-color-text-primary, #292826);
    --ds-select--input-typing-color: var(--ds-color-text-primary, #292826);
    --ds-select--input-border-color: var(--ds-color-border-control, #7f7a73);
    --ds-select--input-icon-color: var(--ds-color-text-secondary, #5e5a55);

    /*  option */
    --ds-select--option-background-color-hover: var(--ds-color-surface-sunken, #e4e2dd);
    --ds-select--option-background-color: var(--ds-color-surface-raised, #ffffff);

    --ds-select--options-scroll-background-color: var(--ds-color-surface-sunken, #e4e2dd);
    --ds-select--options-scroll-thumb-background-color: var(--ds-color-border-strong, #bebab2);
    --ds-select--options-scroll-thumb-background-color-hover: var(
      --ds-color-border-control,
      #7f7a73
    );
    --ds-select--options-border-color: var(--ds-color-border, #d9d6d0);

    --ds-select--options-font: var(--weight, var(--ds-globals-font-weight-regular-400))
      var(--ds-globals-font-size-16) / var(--ds-globals-font-line-height-24)
      var(--ds-globals-font-family-primary);
    /* hover */
    --ds-select--input-border-color-hover: var(--ds-color-text-primary, #292826);
    /* focus */
    --ds-select--input-border-color-focus: var(--ds-color-focus-ring, #226bc0);
    /* disabled */
    /* label */
    --ds-select--label-color-disabled: var(--ds-color-text-disabled, #afaaa3);
    /* helper */
    --ds-select--helper-color-disabled: var(
      --ds-color-text-secondary,
      #5e5a55
    ); /* readable: may say why the field is off */
    /* placeholder */
    --ds-select--placeholder-color-disabled: var(--ds-color-text-disabled, #afaaa3);
    /* input */
    --ds-select--input-color-disabled: var(--ds-color-text-disabled, #afaaa3);
    --ds-select--input-border-color-disabled: var(--ds-color-border, #d9d6d0);
    --ds-select--input-icon-color-disabled: var(--ds-color-text-disabled, #afaaa3);
  }

  :host([state="error"]) {
    /* label */
    --ds-select--label-color: var(--ds-color-error, #ae3f46);
    /* helper */
    --ds-select--helper-color: var(--ds-color-error, #ae3f46);
    /* placeholder */
    --ds-select--placeholder-color: var(--ds-color-text-secondary, #5e5a55);
    /* input */
    --ds-select--input-color: var(--ds-color-text-primary, #292826);
    --ds-select--input-typing-color: var(--ds-color-text-primary, #292826);
    --ds-select--input-border-color: var(--ds-color-error, #ae3f46);
    --ds-select--input-icon-color: var(--ds-color-text-secondary, #5e5a55);

    /*  option */

    --ds-select--options-font: var(--weight, var(--ds-globals-font-weight-regular-400))
      var(--ds-globals-font-size-16) / var(--ds-globals-font-line-height-24)
      var(--ds-globals-font-family-primary);
    /* hover */
    --ds-select--input-border-color-hover: var(--ds-color-error, #ae3f46);
    /* focus */
    --ds-select--input-border-color-focus: var(--ds-color-error, #ae3f46);
  }
  :host([disabled]),
  :host([disabled]):nth-child(n),
  :host([disabled]) input,
  :host([disabled]) .icon,
  :host([disabled]) label {
    cursor: not-allowed;
    pointer-events: not-allowed;
    user-select: none;
  }
`;
export const selectStyle = css`
  input {
    anchor-name: --ds-select--anchor;
    cursor: pointer;
    border-width: 0px;
    background: unset;
    padding: 8px 12px;
    padding-right: 42px;
    width: 100%;
    width: -webkit-fill-available;
    width: -moz-available;
    border-radius: 4px;
    outline: 1px solid var(--ds-select--input-border-color);
    height: 29px;
    text-align: left;
    justify-content: center;
    text-justify: center;
    font: var(--weight, var(--ds-globals-font-weight-regular-400)) var(--ds-globals-font-size-16) /
      var(--ds-globals-font-line-height-24) var(--ds-globals-font-family-primary);
    box-sizing: border-box;
    height: inherit !important;
    max-height: inherit !important;
  }
  .input-wrapper {
    position: relative;
    width: 100%;
    width: -webkit-fill-available;
    width: -moz-available;
    height: 48px;
    max-height: inherit;
  }
  input[type="button"] {
    height: 48px;
    color: var(--ds-select--placeholder-color);
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
    padding-right: 42px;
  }
  input::placeholder,
  input::-webkit-input-placeholder {
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
    padding: 4px 0px;
    padding-right: 42px;
    color: var(--ds-select--placeholder-color);
    font: var(--weight, var(--ds-globals-font-weight-regular-400)) var(--ds-globals-font-size-16) /
      var(--ds-globals-font-line-height-24) var(--ds-globals-font-family-primary);
  }
  .icon {
    position: absolute;
    color: var(--ds-select--input-icon-color);
    z-index: 0;
    /* 24px box with the 12 x 8 chevron centred: same spot as the old 12 x 8 SVG */
    right: 14px;
    top: calc(45.5% - 8px);
    cursor: pointer;
  }

  input.has-value::placeholder,
  input.has-value::-webkit-input-placeholder,
  input.has-value {
    color: var(--ds-select--input-typing-color);
  }
  input option {
    background-color: var(--ds-select--option-background-color);
  }
  label {
    max-width: -webkit-fill-available;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
    position: absolute;
    z-index: 0;
    top: -11px;
    left: 12px;
    color: var(--ds-select--label-color);
    padding: 0px 4px;
    background-color: var(--ds-color-surface, #ffffff);
    font: var(--weight, var(--ds-globals-font-weight-regular-400)) var(--ds-globals-font-size-12) /
      var(--ds-globals-font-line-height-16) var(--ds-globals-font-family-primary);
    letter-spacing: 0rem;
    text-align: left;
  }
  .helper-text {
    padding: 8px 16px;
    color: var(--ds-select--helper-color);
    width: -webkit-fill-available;
    font: var(--weight, var(--ds-globals-font-weight-regular-400)) var(--ds-globals-font-size-12) /
      var(--ds-globals-font-line-height-16) var(--ds-globals-font-family-primary);
  }
  .options-list {
    z-index: 1;
    list-style-type: none;
    box-sizing: border-box;
    color: inherit;
    background: var(--ds-select--option-background-color);
    color: var(--ds-select--input-typing-color);
    margin: 0;
    padding: 0px;
    width: -webkit-fill-available;
    width: -moz-available;
    border-width: 1px;
    border-style: solid;
    border-color: var(--ds-select--options-border-color);
    overflow-y: auto;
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
  .options-list::-webkit-scrollbar {
    width: 10px;
    background-color: var(--ds-select--options-scroll-background-color);
  }

  .options-list::-webkit-scrollbar-thumb {
    background-color: var(--ds-select--options-scroll-thumb-background-color);
    border-radius: 26px;
  }

  .options-list::-webkit-scrollbar-thumb:hover,
  .options-list::-webkit-scrollbar-thumb:active,
  .options-list:hover::-webkit-scrollbar-thumb {
    background-color: var(--ds-select--options-scroll-thumb-background-color-hover);
  }

  .options-list:has(> :nth-child(n + 5)) {
    max-height: 250px;
  }
  .options-list > ds-select-option {
    border-width: 0px 0px 1px 0px;
    border-style: solid;
    border-color: var(--ds-select--options-border-color);
    border-right: 0px;
    border-left: 0px;
  }
  .options-list > ds-select-option:last-child {
    border-width: 0px;
  }
  .options-list > ds-select-option::marker {
    unicode-bidi: none;
    font-variant-numeric: none;
    text-transform: none;
    color: transparent;
  }
  /* hover */
  :host(:hover:not([disabled])) input,
  input:hover {
    border-color: var(--ds-select--input-border-color-hover);
  }

  /* focus */
  input:focus,
  input:focus-visible {
    outline: 2px solid var(--ds-select--input-border-color-focus);
  }

  input.isOpen {
    outline: 2px solid var(--ds-select--input-border-color-focus);
  }
  /* disabled */
  :host(:disabled) input,
  input:disabled,
  input:disabled:hover {
    outline: 1px solid var(--ds-select--input-border-color-disabled);

    color: var(--ds-select--input-color-disabled);
  }
  input:disabled ::placeholder,
  input:disabled ::-webkit-input-placeholder {
    color: var(--ds-select--placeholder-color-disabled);
  }
  :host([disabled]) label {
    color: var(--ds-select--label-color-disabled);
  }
  :host([disabled]) .helper-text {
    color: var(--ds-select--helper-color-disabled);
  }
  :host([disabled]) .icon {
    color: var(--ds-select--input-icon-color-disabled);
  }
`;
