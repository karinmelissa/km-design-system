import { c, useProp, useEvent, type InferProps } from "atomico";
import { chipStyle } from "../css/chip.style";
import { ChipPropsType } from "./Chip.type";

export type ChipClickDetail = { selected: boolean };

/** Toggleable chip for filters and selections; dispatches `ds-click` with the new state. */
function ChipView({ selected, disabled, ariaLabel }: InferProps<typeof ChipPropsType>) {
  const [, setSelected] = useProp<boolean>("selected");
  const dispatchClick = useEvent<ChipClickDetail>("ds-click", { bubbles: true, composed: true });
  /** @deprecated 1.x name, dispatched until 3.0 */
  const dispatchLegacyClick = useEvent<ChipClickDetail>("ClickChip", {
    bubbles: true,
    composed: true,
  });

  const toggle = (e: Event) => {
    e.stopPropagation();
    if (disabled) return;
    const next = !selected;
    setSelected(next);
    dispatchClick({ selected: next });
    dispatchLegacyClick({ selected: next });
  };

  const handleKeyDown = (e: KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggle(e);
    }
  };

  return (
    <host shadowDom>
      <div
        className={
          "ds-chip-wrapper" +
          (!disabled && selected ? " selected" : "") +
          (disabled ? " disabled" : "")
        }
        role="button"
        tabindex={disabled ? "-1" : "0"}
        aria-pressed={selected ? "true" : "false"}
        aria-disabled={disabled ? "true" : undefined}
        aria-label={ariaLabel || undefined}
        onclick={toggle}
        onkeydown={handleKeyDown}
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
      </div>
    </host>
  );
}

export const Chip = c(ChipView, { props: ChipPropsType, styles: [chipStyle] });
