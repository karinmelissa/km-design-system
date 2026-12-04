import { c, useProp, useEvent, type InferProps } from "atomico";
import { chipStyle } from "../css/chip.style";
import { ChipPropsType } from "./Chip.type";

export type ChipClickDetail = { selected: boolean };

/** Toggleable chip for filters and selections; dispatches `ds-click` with the new state. */
function ChipView({ selected, disabled, ariaLabel }: InferProps<typeof ChipPropsType>) {
  const [, setSelected] = useProp<boolean>("selected");
  const dispatchClick = useEvent<ChipClickDetail>("ds-click", { bubbles: true, composed: true });

  // a native <button>: Enter and Space produce the click, disabled blocks it
  const toggle = (e: Event) => {
    e.stopPropagation();
    if (disabled) return;
    const next = !selected;
    setSelected(next);
    dispatchClick({ selected: next });
  };

  return (
    <host shadowDom>
      <button
        type="button"
        className={
          "ds-chip-wrapper" +
          (!disabled && selected ? " selected" : "") +
          (disabled ? " disabled" : "")
        }
        disabled={Boolean(disabled)}
        aria-pressed={selected ? "true" : "false"}
        aria-label={ariaLabel || undefined}
        onclick={toggle}
      >
        <slot className="ds-chip-slot-icon" name="icon"></slot>
        <slot className="ds-chip-slot-label"></slot>
        <div
          className="ds-chip-x-button"
          style={{ display: selected ? "flex" : "none" }}
          aria-hidden="true"
        >
          <ds-icon name="close" size={16}></ds-icon>
        </div>
      </button>
    </host>
  );
}

export const Chip = c(ChipView, { props: ChipPropsType, styles: [chipStyle] });
