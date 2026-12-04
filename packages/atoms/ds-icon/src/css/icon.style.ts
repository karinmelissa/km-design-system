import { css } from "atomico";

export const iconStyle = css`
  :host {
    display: inline-flex;
    flex-shrink: 0;
    line-height: 0;
    /* inherits: set --ds-icon--color on the icon or on any ancestor */
    color: var(--ds-icon--color, currentColor);
    vertical-align: middle;
  }

  svg {
    display: block;
  }
`;
