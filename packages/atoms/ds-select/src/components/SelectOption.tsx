import { c, css, useEvent, type InferProps } from "atomico";

/**
 * One option of ds-select. Rendered by ds-select from its `options`; `active` marks
 * the option highlighted with the keyboard (referenced by `aria-activedescendant`).
 */
const SelectOptionProps = {
  key: { type: String, reflect: true, value: (): string => "" },
  value: { type: String, reflect: true, value: (): string => "" },
  label: { type: String, reflect: true, value: (): string => "" },
  selected: { type: Boolean, reflect: true, value: (): boolean => false },
  active: { type: Boolean, reflect: true, value: (): boolean => false },
};

function SelectOptionView({ selected, label }: InferProps<typeof SelectOptionProps>) {
  const dispatchOptionClick = useEvent("ds-option-click", { bubbles: true, composed: true });
  /** @deprecated 1.x name, dispatched until 3.0 */
  const dispatchLegacyOptionClick = useEvent("OptionClick", { bubbles: true, composed: true });
  return (
    <host
      shadowDom
      role="option"
      aria-selected={selected ? "true" : "false"}
      // keep focus on the combobox while the pointer picks an option
      onmousedown={(event: MouseEvent) => event.preventDefault()}
      onclick={(event: Event) => {
        event.stopPropagation();
        dispatchOptionClick();
        dispatchLegacyOptionClick();
      }}
    >
      <slot></slot>
      {label}
    </host>
  );
}

const SelectOptionStyles = css`
  :host {
    display: block;
    font: var(--ds-select-options-font);
    letter-spacing: 0rem;
    text-align: left;
    padding: 8px 16px;
    background: var(--ds-select-option-background-color);
    cursor: pointer;
  }
  :host(:hover),
  :host([active]) {
    background-color: var(--ds-select-option-background-color-hover);
  }
  :host([active]) {
    outline: 2px solid var(--ds-select-input-border-color-focus);
    outline-offset: -2px;
  }
`;

export const SelectOption = c(SelectOptionView, {
  props: SelectOptionProps,
  styles: SelectOptionStyles,
});
if (!customElements.get("ds-select-option"))
  customElements.define("ds-select-option", SelectOption);
