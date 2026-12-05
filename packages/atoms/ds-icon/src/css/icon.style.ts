import { css } from "atomico";

export const iconStyle = css`
  :host {
    /* inherits: set --ds-icon--color on the icon or on any ancestor */
    --ds-icon--stroke-width: var(--ds-icon-stroke, 1.5);
    display: inline-flex;
    flex-shrink: 0;
    line-height: 0;
    color: var(--ds-icon--color, currentColor);
    vertical-align: middle;
  }
  svg {
    display: block;
    overflow: visible;
  }
  path {
    /* the style's line: the same width at 16, 20 and 24 px (KM) */
    stroke-width: var(--ds-icon--stroke-width);
    stroke-linecap: var(--ds-icon-cap, square);
    stroke-linejoin: var(--ds-icon-join, miter);
    vector-effect: non-scaling-stroke;
  }
`;
