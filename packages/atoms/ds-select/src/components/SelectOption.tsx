import { c, useEvent, type InferProps } from "atomico";
import { SelectOptionT } from "./SelectOption.type";
import { SelectOptionStyles } from "../css/select-option.style";

/**
 * One option of ds-select. Rendered by ds-select from its `options`; `active` marks
 * the option highlighted with the keyboard (referenced by `aria-activedescendant`).
 */
function SelectOptionView({ selected, label }: InferProps<typeof SelectOptionT>) {
  const dispatchOptionClick = useEvent("ds-option-click", { bubbles: true, composed: true });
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
      }}
    >
      <slot></slot>
      {label}
    </host>
  );
}

export const SelectOption = c(SelectOptionView, {
  props: SelectOptionT,
  styles: SelectOptionStyles,
});
if (!customElements.get("ds-select-option"))
  customElements.define("ds-select-option", SelectOption);
