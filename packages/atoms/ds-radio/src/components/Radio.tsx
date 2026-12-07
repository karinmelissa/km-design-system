import { c, type InferProps } from "atomico";
import { RadioT } from "./Radio.type";
import { radioStyle } from "../css/radio.style";

/**
 * One option of a `<ds-radio-group>` (KM: the only round control, a circle with a dot).
 * The group checks it, moves focus to it and handles the keyboard: use it only inside a
 * group. The host is the `radio` element, named by `label`.
 *
 * @cssprop --ds-radio--circle-size - Diameter of the circle (default: 20px)
 * @cssprop --ds-radio--circle-background - Circle fill (default: --ds-color-surface-raised)
 * @cssprop --ds-radio--circle-border-color - Circle border (default: --ds-color-border-control)
 * @cssprop --ds-radio--dot-color - Dot of the checked option (default: --ds-color-action)
 * @cssprop --ds-radio--label-color - Option text (default: --ds-color-text-primary)
 */
function RadioView({ checked, disabled, label }: InferProps<typeof RadioT>) {
  return (
    <host
      shadowDom
      role="radio"
      aria-checked={checked ? "true" : "false"}
      aria-disabled={disabled ? "true" : undefined}
    >
      <span className="ds-radio" part="base">
        <span className="ds-radio-circle" part="circle"></span>
        {label && <span className="ds-radio-label">{label}</span>}
      </span>
    </host>
  );
}

export const Radio = c(RadioView, { props: RadioT, styles: [radioStyle] });
