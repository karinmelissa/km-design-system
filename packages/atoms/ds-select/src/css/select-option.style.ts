import { css } from "atomico";

// An option of ds-select: it reads the select's public tokens (inherited custom properties)
export const SelectOptionStyles = css`
  :host {
    display: block;
    padding: var(--ds-space-2, 0.5rem) var(--ds-space-4, 1rem);
    background: var(--ds-select--list-background, var(--ds-color-surface-raised, #fbf9f4));
    color: var(--ds-select--text-color, var(--ds-color-text-primary, #17181c));
    font-family: var(--ds-type-body-family, "Space Grotesk", system-ui, sans-serif);
    font-size: var(--ds-type-body-size, 1rem);
    line-height: var(--ds-type-body-line-height, 1.5);
    text-align: left;
    cursor: pointer;
  }
  :host(:hover),
  :host([active]) {
    background: var(--ds-select--option-background-hover, var(--ds-color-surface-band, #ece6da));
  }
  :host([active]) {
    outline: 2px solid var(--ds-color-focus-ring, #17181c);
    outline-offset: -2px;
  }
  :host([aria-selected="true"]) {
    font-weight: var(--ds-type-field-label-weight, 500);
  }
`;
