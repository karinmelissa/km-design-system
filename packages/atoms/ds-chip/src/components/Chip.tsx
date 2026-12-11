import { c, useProp, useEvent, type InferProps } from "atomico";
import { chipStyle } from "../css/chip.style";
import { ChipPropsType } from "./Chip.type";

export type ChipClickDetail = { selected: boolean };

/**
 * Toggleable chip for filters and selections (KM: mono 13 px, several active at once);
 * dispatches `ds-click` with the new state. Selected, it fills with the action colour and
 * shows a leading check. At least 44 px high.
 *
 * @cssprop --ds-chip--background - Background (default: --ds-color-surface-raised)
 * @cssprop --ds-chip--color - Text and icon (default: --ds-color-text-primary)
 * @cssprop --ds-chip--border-color - Border (default: --ds-color-border-control)
 * @cssprop --ds-chip--background-selected - Selected background (default: --ds-color-action)
 * @cssprop --ds-chip--color-selected - Selected text and check (default: --ds-color-on-action)
 * @cssprop --ds-chip--radius - Corner radius (default: --ds-radius-control)
 */
function ChipView({
  selected,
  disabled,
  ariaLabel,
  ariaDescription,
}: InferProps<typeof ChipPropsType>) {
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
      {/* aria-description is a global ARIA 1.3 attribute that aria-query does not list yet */}
      {/* eslint-disable-next-line jsx-a11y/role-supports-aria-props */}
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
        aria-description={ariaDescription || undefined}
        onclick={toggle}
      >
        {selected && (
          <ds-icon className="ds-chip-check" name="check" size={16} aria-hidden="true"></ds-icon>
        )}
        <slot className="ds-chip-slot-icon" name="icon"></slot>
        <slot className="ds-chip-slot-label"></slot>
      </button>
    </host>
  );
}

export const Chip = c(ChipView, { props: ChipPropsType, styles: [chipStyle] });
