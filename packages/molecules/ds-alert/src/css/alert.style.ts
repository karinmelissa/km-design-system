import { css } from "atomico";

// KM alert. Static styles: the (normalised) type is a class of the wrapper, so an unknown
// type still renders as info. Background {type}-subtle; border, icon, title and text in
// {type}; corners from the container radius.
export const alertStyle = css`
  :host {
    display: block;
    box-sizing: border-box;
    width: 100%;
  }

  .type-success {
    --_alert-bg: var(--ds-color-success-subtle, #e7ead8);
    --_alert-fg: var(--ds-color-success, #4f5a2e);
  }
  .type-error {
    --_alert-bg: var(--ds-color-error-subtle, #f6e3dc);
    --_alert-fg: var(--ds-color-error, #9c3b26);
  }
  .type-warning {
    --_alert-bg: var(--ds-color-warning-subtle, #f6ecd2);
    --_alert-fg: var(--ds-color-warning, #7a5a12);
  }
  .type-info {
    --_alert-bg: var(--ds-color-info-subtle, #e3ebee);
    --_alert-fg: var(--ds-color-info, #3e5c6b);
  }

  .alert-wrapper {
    display: flex;
    align-items: flex-start;
    gap: calc(var(--ds-space-3, 0.75rem) + 2px);
    box-sizing: border-box;
    width: 100%;
    padding: var(--ds-space-4, 1rem) var(--ds-space-2, 0.5rem) var(--ds-space-4, 1rem)
      calc(var(--ds-space-4, 1rem) + 2px);
    background: var(--ds-alert--background, var(--_alert-bg));
    color: var(--ds-alert--color, var(--_alert-fg));
    border: var(--ds-alert--border-width, var(--ds-border-width, 1.5px)) solid currentColor;
    border-radius: var(--ds-alert--radius, var(--ds-radius-container, 0));
    font-family: var(--ds-type-body-family, "Space Grotesk", system-ui, sans-serif);
  }

  .title-icon {
    display: flex;
    flex: none;
    color: inherit;
  }

  .body {
    flex: 1;
    min-width: 0;
  }

  .title {
    margin: 0;
    font-size: var(--ds-type-body-size, 1rem);
    font-weight: 500;
    line-height: var(--ds-type-body-line-height, 1.5);
  }

  .content {
    display: flex;
    flex-direction: column;
    gap: var(--ds-space-3, 0.75rem);
  }
  .title + .content {
    margin-top: var(--ds-space-1, 0.25rem);
  }

  ::slotted([slot="content"]) {
    margin: 0;
    color: inherit;
    font-size: 0.9375rem;
    line-height: var(--ds-type-body-line-height, 1.5);
  }

  ::slotted([slot="content-button"]) {
    display: flex;
    flex-wrap: wrap;
    justify-content: flex-end;
    gap: var(--ds-space-3, 0.75rem);
  }

  /* KM: a 44 px close area, pulled up to align its cross with the title */
  .close-icon {
    all: unset;
    display: grid;
    place-content: center;
    flex: none;
    width: 44px;
    height: 44px;
    margin-top: calc(-1 * var(--ds-space-3, 0.75rem));
    margin-left: auto;
    color: inherit;
    cursor: pointer;
  }
  .close-icon ds-icon {
    /* KM: the cross is drawn with the border width */
    --ds-icon--stroke-width: var(--ds-alert--border-width, var(--ds-border-width, 1.5px));
  }
  .close-icon:focus-visible {
    outline: 2px solid var(--ds-color-focus-ring, #17181c);
    outline-offset: 2px;
  }

  @media only screen and (width <= 576px) {
    ::slotted([slot="content-button"]) {
      flex-direction: column-reverse;
      align-items: stretch;
    }
  }
`;
