import { css } from "atomico";

// KM switch: track md 44 x 24 (thumb 16) or sm 36 x 20 (thumb 12), with the style's
// control radius. Off: surface-raised track, border-control line and thumb. On: action
// track, on-action thumb at the end. The thumb slides with --ds-motion-fast (none under
// reduced motion). Icons in the start/end slots: the active one in text-primary, the
// other in text-secondary. The row is at least 44 px high.
export const switchStyle = css`
  :host {
    --ds-switch--track-background: var(--ds-color-surface-raised, #fbf9f4);
    --ds-switch--track-border-color: var(--ds-color-border-control, #17181c);
    --ds-switch--checked-background: var(--ds-color-action, #17181c);
    --ds-switch--checked-thumb-color: var(--ds-color-on-action, #f3efe7);
    --ds-switch--radius: var(--ds-radius-control, 0);
    --ds-switch--label-color: var(--ds-color-text-primary, #17181c);

    --_switch-width: 44px;
    --_switch-height: 24px;
    --_switch-thumb: 16px;
    --_switch-border: var(--ds-border-width, 1.5px);
    /* space between thumb and track edge, the same on every side */
    --_switch-gap: calc(
      (var(--_switch-height) - 2 * var(--_switch-border) - var(--_switch-thumb)) / 2
    );
    --_switch-travel: calc(
      var(--_switch-width) - 2 * var(--_switch-border) - 2 *
        var(--_switch-gap) - var(--_switch-thumb)
    );

    display: inline-flex;
  }

  :host([size="sm"]) {
    --_switch-width: 36px;
    --_switch-height: 20px;
    --_switch-thumb: 12px;
  }

  .ds-switch {
    all: unset;
    box-sizing: border-box;
    --_switch-bg: var(--ds-switch--track-background);
    --_switch-line: var(--ds-switch--track-border-color);
    --_switch-knob: var(--ds-switch--track-border-color);
    --_switch-label: var(--ds-switch--label-color);
    display: inline-flex;
    align-items: center;
    gap: var(--ds-space-3, 0.75rem);
    min-height: 44px;
    cursor: pointer;
    user-select: none;
  }

  :host([checked]) .ds-switch {
    --_switch-bg: var(--ds-switch--checked-background);
    --_switch-line: var(--ds-switch--checked-background);
    --_switch-knob: var(--ds-switch--checked-thumb-color);
  }

  .ds-switch:not(:disabled):hover {
    --_switch-bg: var(--ds-color-surface-band, #ece6da);
  }
  :host([checked]) .ds-switch:not(:disabled):hover {
    --_switch-bg: var(--ds-color-action-hover, #2c2d32);
    --_switch-line: var(--ds-color-action-hover, #2c2d32);
  }

  /* disabled by the prop or by a disabled fieldset (form-associated :disabled) */
  .ds-switch:disabled {
    --_switch-bg: var(--ds-color-surface-disabled, #e4ded2);
    --_switch-line: var(--ds-color-text-disabled, #7a766e);
    --_switch-knob: var(--ds-color-text-disabled, #7a766e);
    --_switch-label: var(--ds-color-text-disabled, #7a766e);
    cursor: not-allowed;
  }

  .ds-switch-track {
    flex-shrink: 0;
    box-sizing: border-box;
    position: relative;
    width: var(--_switch-width);
    height: var(--_switch-height);
    border: var(--_switch-border) solid var(--_switch-line);
    border-radius: var(--ds-switch--radius);
    background: var(--_switch-bg);
    transition: background var(--ds-motion-fast, 160ms) var(--ds-motion-easing, ease);
  }

  .ds-switch:focus-visible .ds-switch-track {
    outline: 2px solid var(--ds-color-focus-ring, #17181c);
    outline-offset: 2px;
  }

  .ds-switch-thumb {
    position: absolute;
    top: var(--_switch-gap);
    left: var(--_switch-gap);
    width: var(--_switch-thumb);
    height: var(--_switch-thumb);
    border-radius: var(--ds-switch--radius);
    background: var(--_switch-knob);
    transition: transform var(--ds-motion-fast, 160ms) var(--ds-motion-easing, ease);
  }
  :host([checked]) .ds-switch-thumb {
    transform: translateX(var(--_switch-travel));
  }

  .ds-switch-icon {
    display: inline-flex;
    color: var(--ds-color-text-secondary, #3b3a38);
  }
  .ds-switch-icon[hidden] {
    display: none;
  }
  :host(:not([checked])) .ds-switch-icon-start,
  :host([checked]) .ds-switch-icon-end {
    color: var(--ds-color-text-primary, #17181c);
  }

  .ds-switch-label {
    color: var(--_switch-label);
    font-family: var(--ds-type-body-family, "Space Grotesk", system-ui, sans-serif);
    font-size: var(--ds-type-body-size, 1rem);
    font-weight: var(--ds-type-body-weight, 400);
    line-height: var(--ds-type-body-line-height, 1.5);
  }

  @media (prefers-reduced-motion: reduce) {
    .ds-switch-track,
    .ds-switch-thumb {
      transition: none;
    }
  }
`;
