import { css } from "atomico";
import { getToken } from "./button.tokens";
import { getStateToken } from "./button.state.tokens";

/** The --ds-button--* tokens of one variant and state; the styles read them directly. */
export const customProperties = (variant: string, state: string) =>
  state != "default" ? getStateToken(variant, state) : getToken(variant);

/** Layout, states and sizes; colours come from the --ds-button--* tokens above. */
export const ButtonStyles = [
  css`
    button,
    a {
      background-color: var(--ds-button--background);
      color: var(--ds-button--color);
      border-radius: var(--ds-globals-border-radius-400, 32px);
      border-style: solid;
      border-width: var(--ds-button--border-width);
      border-color: var(--ds-button--border-color);
      text-align: center;
      vertical-align: middle;
      display: flex;
      gap: 0.5rem;
      align-items: center;
      justify-content: center;
      box-sizing: border-box;
      text-decoration: none;
      position: relative;
      font-family: var(--ds-globals-font-family-primary, inherit);
      font-size: 16px;
      font-weight: 500;
      line-height: 24px;

      .label {
        font: inherit;
      }
    }

    button:enabled,
    a[href] {
      cursor: pointer;
    }

    button:active,
    a[href]:active {
      color: var(--ds-button--color-active);
      background: var(--ds-button--background-active);
      border-color: var(--ds-button--border-color-active);
    }

    button:focus-visible,
    a:focus-visible {
      color: var(--ds-button--color-focus);
      background: var(--ds-button--background-focus);
      border: var(--ds-button--border-width-focus) solid var(--ds-button--border-color-focus);
      outline: none;
    }

    button:disabled,
    a[aria-disabled="true"] {
      background-color: var(--ds-button--background-disabled);
      color: var(--ds-button--color-disabled);
      border-color: var(--ds-button--border-color-disabled);
      border-width: var(--ds-button--border-width, 0px);
      cursor: not-allowed;
      pointer-events: none;
    }

    button:hover:enabled:not(:active),
    a[href]:hover:not(:active) {
      background-color: var(--ds-button--background-hover);
      color: var(--ds-button--color-hover);
      border-color: var(--ds-button--border-color-hover);
    }

    :host([disabled]) {
      pointer-events: none;
    }

    /* loading: the label keeps naming the button but only the spinner is visible */
    .is-loading .label {
      position: absolute;
      width: 1px;
      height: 1px;
      overflow: hidden;
      clip-path: inset(50%);
      white-space: nowrap;
    }

    ::slotted([slot="start"]),
    ::slotted([slot="end"]) {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 16px;
      height: 16px;
      flex-shrink: 0;
      color: inherit;
      fill: currentColor;
    }
    .button-size__sm {
      padding: 8px 16px;
    }

    .button-size__md {
      padding: 12px 24px;
    }

    .button-size__lg {
      padding: 16px 32px;
    }

    .button--icon.button-size__sm {
      padding: 8px;
    }
    .button--icon.button-size__md {
      padding: 12px;
    }

    .button--icon.button-size__lg {
      padding: 16px;
    }

    .spinner {
      border: 2px solid var(--ds-button--color-disabled, currentColor);
      border-top: 2px solid var(--ds-button--color, currentColor);
      border-radius: 50%;
      width: 20px;
      height: 20px;
      animation: spin 0.8s linear infinite;
    }

    @keyframes spin {
      0% {
        transform: rotate(0deg);
      }
      100% {
        transform: rotate(360deg);
      }
    }
  `,
];
