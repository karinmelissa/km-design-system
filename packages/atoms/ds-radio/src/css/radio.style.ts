import { css } from "atomico";

// KM radio: a 20 px circle (the only round control) on surface-raised with a
// border-control line; checked shows a 10 px action dot. Option row at least 44 px.
// The group passes its error and disabled states down by inheritance through the
// private --_radio-group-* properties, which win over the option's own colours.
export const radioStyle = css`
  :host {
    --ds-radio--circle-size: 20px;
    --ds-radio--circle-background: var(--ds-color-surface-raised, #fbf9f4);
    --ds-radio--circle-border-color: var(--ds-color-border-control, #17181c);
    --ds-radio--dot-color: var(--ds-color-action, #17181c);
    --ds-radio--label-color: var(--ds-color-text-primary, #17181c);

    display: inline-flex;
    cursor: var(--_radio-group-cursor, pointer);
    outline: none;
  }

  .ds-radio {
    --_radio-bg: var(--_radio-group-bg, var(--ds-radio--circle-background));
    --_radio-border: var(--_radio-group-border, var(--ds-radio--circle-border-color));
    --_radio-dot: var(--_radio-group-dot, var(--ds-radio--dot-color));
    --_radio-label: var(--_radio-group-label, var(--ds-radio--label-color));
    display: inline-flex;
    align-items: center;
    gap: var(--ds-space-3, 0.75rem);
    min-height: 44px;
    user-select: none;
  }

  :host(:not([disabled]):hover) .ds-radio {
    --_radio-bg: var(--_radio-group-bg, var(--ds-color-surface-band, #ece6da));
  }

  :host([disabled]) {
    cursor: not-allowed;
  }
  :host([disabled]) .ds-radio {
    --_radio-bg: var(--ds-color-surface-disabled, #e4ded2);
    --_radio-border: var(--ds-color-text-disabled, #7a766e);
    --_radio-dot: var(--ds-color-text-disabled, #7a766e);
    --_radio-label: var(--ds-color-text-disabled, #7a766e);
  }

  .ds-radio-circle {
    flex-shrink: 0;
    box-sizing: border-box;
    width: var(--ds-radio--circle-size);
    height: var(--ds-radio--circle-size);
    display: grid;
    place-content: center;
    border-radius: var(--ds-radius-round, 50%);
    border: var(--ds-border-width, 1.5px) solid var(--_radio-border);
    background: var(--_radio-bg);
    transition: background var(--ds-motion-fast, 160ms) var(--ds-motion-easing, ease);
  }

  .ds-radio-circle::before {
    content: "";
    width: calc(var(--ds-radio--circle-size) / 2);
    height: calc(var(--ds-radio--circle-size) / 2);
    border-radius: var(--ds-radius-round, 50%);
    background: var(--_radio-dot);
    transform: scale(0);
    transition: transform var(--ds-motion-fast, 160ms) var(--ds-motion-easing, ease);
  }
  :host([checked]) .ds-radio-circle::before {
    transform: scale(1);
  }

  :host(:focus-visible) .ds-radio-circle {
    outline: 2px solid var(--ds-color-focus-ring, #17181c);
    outline-offset: 2px;
  }

  .ds-radio-label {
    color: var(--_radio-label);
    font-family: var(--ds-type-body-family, "Space Grotesk", system-ui, sans-serif);
    font-size: var(--ds-type-body-size, 1rem);
    font-weight: var(--ds-type-body-weight, 400);
    line-height: var(--ds-type-body-line-height, 1.5);
  }

  @media (prefers-reduced-motion: reduce) {
    .ds-radio-circle,
    .ds-radio-circle::before {
      transition: none;
    }
  }
`;
