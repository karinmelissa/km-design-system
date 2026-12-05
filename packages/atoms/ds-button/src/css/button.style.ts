import { css } from "atomico";

// KM button. Static styles: every variant, size and (deprecated) state is a rule on a
// reflected host attribute, so nothing is rebuilt on render. The public tokens hold the
// colours of the current variant; an app overrides them on the element. Fallbacks are
// the Terminal light values.
export const ButtonStyles = [
  css`
    :host {
      --ds-button--background: var(--ds-color-action, #17181c);
      --ds-button--background-hover: var(--ds-color-action-hover, #2c2d32);
      --ds-button--background-active: var(--ds-color-action-active, #3b3c41);
      --ds-button--color: var(--ds-color-on-action, #f3efe7);
      --ds-button--border-color: transparent;
      --ds-button--border-width: var(--ds-border-width, 1.5px);
      --ds-button--radius: var(--ds-radius-control, 0);
      display: inline-flex;
      vertical-align: middle;
    }

    /* secondary: transparent with a line; tertiary: text with an underline */
    :host([variant="secondary"]),
    :host([variant="tertiary"]) {
      --ds-button--background: transparent;
      --ds-button--background-hover: var(--ds-color-surface-band, #ece6da);
      --ds-button--background-active: var(--ds-color-surface-sunken, #e8e1d3);
      --ds-button--color: var(--ds-color-text-primary, #17181c);
    }
    :host([variant="secondary"]) {
      --ds-button--border-color: var(--ds-color-border, #17181c);
    }

    /* calls to action (KM: one per view): cta-1 conversion, cta-2 events, cta-3 confirmation */
    :host([variant="cta-1"]) {
      --ds-button--background: var(--ds-color-cta-1, #9a4f1c);
      --ds-button--background-hover: var(--ds-color-cta-1-hover, #814116);
      --ds-button--background-active: var(--ds-color-cta-1-active, #713812);
      --ds-button--color: var(--ds-color-on-cta-1, #f3efe7);
    }
    :host([variant="cta-2"]) {
      --ds-button--background: var(--ds-color-cta-2, #d9a441);
      --ds-button--background-hover: var(--ds-color-cta-2-hover, #bf913d);
      --ds-button--background-active: var(--ds-color-cta-2-active, #ae853a);
      --ds-button--color: var(--ds-color-on-cta-2, #17181c);
    }
    :host([variant="cta-3"]) {
      --ds-button--background: var(--ds-color-cta-3, #5e6b3a);
      --ds-button--background-hover: var(--ds-color-cta-3-hover, #4e592f);
      --ds-button--background-active: var(--ds-color-cta-3-active, #444e28);
      --ds-button--color: var(--ds-color-on-cta-3, #f3efe7);
    }
    /* state: deprecated in 4.0, removed in 5.0; the feedback roles of each variant */
    :host([state="success"]) {
      --ds-button--background: var(--ds-color-success, #4f5a2e);
      --ds-button--background-hover: var(--ds-color-success-hover, #414b25);
      --ds-button--background-active: var(--ds-color-success-active, #38411f);
      --ds-button--color: var(--ds-color-on-success, #f3efe7);
    }
    :host([state="success"][variant="secondary"]),
    :host([state="success"][variant="tertiary"]) {
      --ds-button--background: transparent;
      --ds-button--background-hover: var(--ds-color-success-subtle, #e7ead8);
      --ds-button--background-active: var(--ds-color-success-subtle, #e7ead8);
      --ds-button--color: var(--ds-color-success, #4f5a2e);
    }
    :host([state="success"][variant="secondary"]) {
      --ds-button--border-color: var(--ds-color-success, #4f5a2e);
    }
    :host([state="error"]) {
      --ds-button--background: var(--ds-color-error, #9c3b26);
      --ds-button--background-hover: var(--ds-color-error-hover, #83301e);
      --ds-button--background-active: var(--ds-color-error-active, #732919);
      --ds-button--color: var(--ds-color-on-error, #f3efe7);
    }
    :host([state="error"][variant="secondary"]),
    :host([state="error"][variant="tertiary"]) {
      --ds-button--background: transparent;
      --ds-button--background-hover: var(--ds-color-error-subtle, #f6e3dc);
      --ds-button--background-active: var(--ds-color-error-subtle, #f6e3dc);
      --ds-button--color: var(--ds-color-error, #9c3b26);
    }
    :host([state="error"][variant="secondary"]) {
      --ds-button--border-color: var(--ds-color-error, #9c3b26);
    }
    :host([state="warning"]) {
      --ds-button--background: var(--ds-color-warning, #7a5a12);
      --ds-button--background-hover: var(--ds-color-warning-hover, #664b0d);
      --ds-button--background-active: var(--ds-color-warning-active, #59410a);
      --ds-button--color: var(--ds-color-on-warning, #f3efe7);
    }
    :host([state="warning"][variant="secondary"]),
    :host([state="warning"][variant="tertiary"]) {
      --ds-button--background: transparent;
      --ds-button--background-hover: var(--ds-color-warning-subtle, #f6ecd2);
      --ds-button--background-active: var(--ds-color-warning-subtle, #f6ecd2);
      --ds-button--color: var(--ds-color-warning, #7a5a12);
    }
    :host([state="warning"][variant="secondary"]) {
      --ds-button--border-color: var(--ds-color-warning, #7a5a12);
    }
    :host([state="info"]) {
      --ds-button--background: var(--ds-color-info, #3e5c6b);
      --ds-button--background-hover: var(--ds-color-info-hover, #334c59);
      --ds-button--background-active: var(--ds-color-info-active, #2b424e);
      --ds-button--color: var(--ds-color-on-info, #f3efe7);
    }
    :host([state="info"][variant="secondary"]),
    :host([state="info"][variant="tertiary"]) {
      --ds-button--background: transparent;
      --ds-button--background-hover: var(--ds-color-info-subtle, #e3ebee);
      --ds-button--background-active: var(--ds-color-info-subtle, #e3ebee);
      --ds-button--color: var(--ds-color-info, #3e5c6b);
    }
    :host([state="info"][variant="secondary"]) {
      --ds-button--border-color: var(--ds-color-info, #3e5c6b);
    }
  `,
  css`
    button,
    a {
      --_button-bg: var(--ds-button--background);
      --_button-fg: var(--ds-button--color);
      --_button-font-size: var(--ds-type-button-size, 1.0625rem);
      --_button-pad-block: var(--ds-space-4, 1rem);
      --_button-pad-inline: calc(var(--ds-space-6, 1.5rem) + 2px);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: var(--ds-space-2, 0.5rem);
      box-sizing: border-box;
      position: relative;
      width: 100%;
      min-height: 44px;
      margin: 0;
      padding: var(--_button-pad-block) var(--_button-pad-inline);
      border: var(--ds-button--border-width) solid var(--ds-button--border-color);
      border-radius: var(--ds-button--radius);
      background: var(--_button-bg);
      color: var(--_button-fg);
      font-family: var(--ds-type-button-family, "Space Grotesk", system-ui, sans-serif);
      font-size: var(--_button-font-size);
      font-weight: var(--ds-type-button-weight, 500);
      line-height: var(--ds-type-button-line-height, 1.2);
      text-align: center;
      text-decoration: none;
      transition:
        background-color var(--ds-motion-fast, 160ms) var(--ds-motion-easing, ease),
        color var(--ds-motion-fast, 160ms) var(--ds-motion-easing, ease),
        border-color var(--ds-motion-fast, 160ms) var(--ds-motion-easing, ease);
    }

    .label {
      font: inherit;
    }

    :host([variant="tertiary"]) .label {
      text-decoration: underline;
      text-decoration-thickness: var(--ds-button--border-width);
      text-underline-offset: 4px;
    }
    :host([variant="tertiary"]) :is(button, a):not(.button--icon) {
      --_button-pad-inline: var(--ds-space-1, 0.25rem);
    }

    /* sizes (KM): sm 14 px, md 17 px (--ds-type-button), lg 19 px; always 44 px high or more */
    .button-size__sm {
      --_button-font-size: 0.875rem;
      --_button-pad-block: calc(var(--ds-space-2, 0.5rem) + 2px);
      --_button-pad-inline: var(--ds-space-4, 1rem);
    }
    .button-size__lg {
      --_button-font-size: 1.1875rem;
      --_button-pad-block: calc(var(--ds-space-4, 1rem) + var(--ds-space-1, 0.25rem));
      --_button-pad-inline: var(--ds-space-8, 2rem);
    }
    /* icon only: a 44 x 44 square at every size */
    .button--icon {
      width: 44px;
      height: 44px;
      padding: 0;
    }

    button:enabled,
    a[href] {
      cursor: pointer;
    }
    button:enabled:hover,
    a[href]:hover {
      --_button-bg: var(--ds-button--background-hover);
    }
    button:enabled:active,
    a[href]:active {
      --_button-bg: var(--ds-button--background-active);
    }

    button:focus-visible,
    a:focus-visible {
      outline: 2px solid var(--ds-color-focus-ring, #17181c);
      outline-offset: 2px;
    }

    /* disabled (KM): surface-disabled and text-disabled, the border unchanged */
    button:disabled,
    a[aria-disabled="true"] {
      --_button-bg: var(--ds-color-surface-disabled, #e4ded2);
      --_button-fg: var(--ds-color-text-disabled, #7a766e);
      cursor: not-allowed;
      pointer-events: none;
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
      width: 20px;
      height: 20px;
      flex-shrink: 0;
      color: inherit;
    }

    .spinner {
      box-sizing: border-box;
      width: 20px;
      height: 20px;
      border: 2px solid currentColor;
      border-top-color: transparent;
      border-radius: var(--ds-radius-round, 50%);
      animation: spin 0.8s linear infinite;
    }

    @keyframes spin {
      to {
        transform: rotate(360deg);
      }
    }

    @media (prefers-reduced-motion: reduce) {
      button,
      a {
        transition: none;
      }
      .spinner {
        animation-duration: 2.4s;
      }
    }
  `,
];
