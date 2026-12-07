import { css } from "atomico";

// KM tooltip: the inverse surface with inverse text, mono 12 px (label style, no
// uppercase), 6 x 10 px padding, the style's badge radius, no shadow and a small square
// arrow rotated 45 degrees towards the trigger, 10 px away from it. A transparent bridge
// covers that gap so the pointer can move onto the bubble without closing it.
export const tooltipStyle = css`
  :host {
    --ds-tooltip--background: var(--ds-color-surface-inverse, #17181c);
    --ds-tooltip--color: var(--ds-color-text-inverse, #f3efe7);
    --ds-tooltip--radius: var(--ds-radius-badge, 0);
    --ds-tooltip--max-width: 240px;

    --_tooltip-gap: 10px;
    --_tooltip-arrow: 8px;

    position: relative;
    display: inline-block;
  }

  .ds-tooltip-bubble {
    position: absolute;
    z-index: 10;
    display: none;
    box-sizing: border-box;
    width: max-content;
    max-width: var(--ds-tooltip--max-width);
    padding: 6px 10px;
    border-radius: var(--ds-tooltip--radius);
    background: var(--ds-tooltip--background);
    color: var(--ds-tooltip--color);
    font-family: var(--ds-type-label-family, "JetBrains Mono", ui-monospace, monospace);
    font-size: 0.75rem;
    font-weight: var(--ds-type-label-weight, 400);
    line-height: var(--ds-type-label-line-height, 1.4);
    text-align: center;
  }

  :host([open]) .ds-tooltip-bubble {
    display: block;
  }

  /* the bridge over the gap, and the arrow */
  .ds-tooltip-bubble::before,
  .ds-tooltip-bubble::after {
    content: "";
    position: absolute;
  }
  .ds-tooltip-bubble::after {
    width: var(--_tooltip-arrow);
    height: var(--_tooltip-arrow);
    background: var(--ds-tooltip--background);
  }

  /* top (default) */
  .ds-tooltip-bubble {
    bottom: calc(100% + var(--_tooltip-gap));
    left: 50%;
    transform: translateX(-50%);
  }
  .ds-tooltip-bubble::before {
    top: 100%;
    left: 0;
    right: 0;
    height: var(--_tooltip-gap);
  }
  .ds-tooltip-bubble::after {
    top: 100%;
    left: 50%;
    transform: translate(-50%, -50%) rotate(45deg);
  }

  :host([placement="bottom"]) .ds-tooltip-bubble {
    bottom: auto;
    top: calc(100% + var(--_tooltip-gap));
  }
  :host([placement="bottom"]) .ds-tooltip-bubble::before {
    top: auto;
    bottom: 100%;
  }
  :host([placement="bottom"]) .ds-tooltip-bubble::after {
    top: 0;
  }

  :host([placement="start"]) .ds-tooltip-bubble,
  :host([placement="end"]) .ds-tooltip-bubble {
    bottom: auto;
    top: 50%;
    left: auto;
    transform: translateY(-50%);
  }
  :host([placement="start"]) .ds-tooltip-bubble {
    inset-inline-end: calc(100% + var(--_tooltip-gap));
  }
  :host([placement="end"]) .ds-tooltip-bubble {
    inset-inline-start: calc(100% + var(--_tooltip-gap));
  }
  :host([placement="start"]) .ds-tooltip-bubble::before,
  :host([placement="end"]) .ds-tooltip-bubble::before {
    top: 0;
    bottom: 0;
    left: auto;
    right: auto;
    width: var(--_tooltip-gap);
    height: auto;
  }
  :host([placement="start"]) .ds-tooltip-bubble::before {
    inset-inline-start: 100%;
  }
  :host([placement="end"]) .ds-tooltip-bubble::before {
    inset-inline-end: 100%;
  }
  :host([placement="start"]) .ds-tooltip-bubble::after,
  :host([placement="end"]) .ds-tooltip-bubble::after {
    top: 50%;
    left: auto;
  }
  :host([placement="start"]) .ds-tooltip-bubble::after {
    inset-inline-start: 100%;
    transform: translate(-50%, -50%) rotate(45deg);
  }
  :host([placement="end"]) .ds-tooltip-bubble::after {
    inset-inline-end: 100%;
    transform: translate(50%, -50%) rotate(45deg);
  }
`;
