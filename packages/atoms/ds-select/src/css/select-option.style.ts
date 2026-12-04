import { css } from "atomico";

export const SelectOptionStyles = css`
  :host {
    display: block;
    font: var(--ds-select--options-font);
    letter-spacing: 0rem;
    text-align: left;
    padding: 8px 16px;
    background: var(--ds-select--option-background-color);
    cursor: pointer;
  }
  :host(:hover),
  :host([active]) {
    background-color: var(--ds-select--option-background-color-hover);
  }
  :host([active]) {
    outline: 2px solid var(--ds-select--input-border-color-focus);
    outline-offset: -2px;
  }
`;
