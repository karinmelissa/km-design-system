import { c, useEffect, useEvent, useFormReset, useProp, useState, type InferProps } from "atomico";
import { useFieldsetDisabled, useFormField } from "@karinmelissa/ds-core";
import { SwitchT } from "./Switch.type";
import { switchStyle } from "../css/switch.style";

export type SwitchChangeDetail = { checked: boolean; value: string; name: string };

/**
 * On/off switch (KM: the track takes the style's control radius, square in Terminal and a
 * pill in Groovy). The whole row (icons, track, label) is a native button with
 * `role="switch"`, so any part of it toggles and Space and Enter work. Form-associated like ds-checkbox: submits `name=value`
 * while on, restores its initial state on form reset and follows a disabled fieldset.
 *
 * @slot start - Icon before the track (the sun of a theme toggle)
 * @slot end - Icon after the track (the moon of a theme toggle)
 * @cssprop --ds-switch--track-background - Track when off (default: --ds-color-surface-raised)
 * @cssprop --ds-switch--track-border-color - Track border and thumb when off (default: --ds-color-border-control)
 * @cssprop --ds-switch--checked-background - Track when on (default: --ds-color-action)
 * @cssprop --ds-switch--checked-thumb-color - Thumb when on (default: --ds-color-on-action)
 * @cssprop --ds-switch--radius - Corner radius of track and thumb (default: --ds-radius-control)
 * @cssprop --ds-switch--label-color - Label text (default: --ds-color-text-primary)
 */
function SwitchView({
  checked,
  disabled,
  name,
  value,
  label,
  ariaLabel,
}: InferProps<typeof SwitchT>) {
  const internals = useFormField();
  const [, setChecked] = useProp<boolean>("checked");
  const [initial] = useState(() => Boolean(checked));
  const [icons, setIcons] = useState({ start: false, end: false });
  const fieldsetDisabled = useFieldsetDisabled();
  const isDisabled = Boolean(disabled || fieldsetDisabled);

  const dispatchChange = useEvent<SwitchChangeDetail>("ds-change", {
    bubbles: true,
    composed: true,
  });

  useFormReset(() => setChecked(initial));

  useEffect(() => {
    internals.setFormValue(checked ? value || SwitchT.value.value() : null);
  }, [checked, value]);

  const toggle = () => {
    if (isDisabled) return;
    const next = !checked;
    setChecked(next);
    dispatchChange({ checked: next, value: value || SwitchT.value.value(), name: name ?? "" });
  };

  // an empty slot leaves no gap in the row
  const onSlotChange = (e: Event) => {
    const slot = e.target as HTMLSlotElement;
    const filled = slot.assignedElements().length > 0;
    setIcons((icons) => ({ ...icons, [slot.name]: filled }));
  };

  // the whole row is the switch button: label and icons toggle it, and a disabled
  // switch disables its text too (native disabled)
  return (
    <host shadowDom>
      <button
        type="button"
        className="ds-switch"
        part="base"
        role="switch"
        aria-checked={checked ? "true" : "false"}
        aria-label={!label && ariaLabel ? ariaLabel : undefined}
        disabled={isDisabled}
        onclick={toggle}
      >
        <span className="ds-switch-icon ds-switch-icon-start" hidden={!icons.start}>
          <slot name="start" onslotchange={onSlotChange}></slot>
        </span>
        <span className="ds-switch-track" part="track">
          <span className="ds-switch-thumb" part="thumb"></span>
        </span>
        <span className="ds-switch-icon ds-switch-icon-end" hidden={!icons.end}>
          <slot name="end" onslotchange={onSlotChange}></slot>
        </span>
        {label && <span className="ds-switch-label">{label}</span>}
      </button>
    </host>
  );
}

export const Switch = c(SwitchView, { props: SwitchT, styles: [switchStyle], form: true });
