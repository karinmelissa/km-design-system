import {
  c,
  useProp,
  useEvent,
  useRef,
  useState,
  useEffect,
  useFormReset,
  type InferProps,
} from "atomico";
import { useFieldsetDisabled, useFormField } from "@karinmelissa/ds-core";
import { CheckboxT } from "./Checkbox.type";
import { checkboxStyle } from "../css/checkbox.style";

export type CheckboxChangeDetail = { checked: boolean; value: string; name: string };

/**
 * Checkbox with label, helper text and indeterminate state (KM: a square box with the
 * style's check radius). Form-associated: submits `name=value` while checked, restores
 * its initial state on form reset and reports `required` to the form. The box and its
 * label form one control at least 44 px high.
 *
 * @cssprop --ds-checkbox--box-size - Side of the box (default: 20px)
 * @cssprop --ds-checkbox--box-radius - Corner radius of the box (default: --ds-radius-check)
 * @cssprop --ds-checkbox--box-border-width - Border width of the box (default: --ds-border-width)
 * @cssprop --ds-checkbox--box-background - Unchecked box background (default: --ds-color-surface-raised)
 * @cssprop --ds-checkbox--box-border-color - Unchecked box border (default: --ds-color-border-control)
 * @cssprop --ds-checkbox--checked-background - Checked and indeterminate box (default: --ds-color-action)
 * @cssprop --ds-checkbox--checked-color - Check and minus mark (default: --ds-color-on-action)
 * @cssprop --ds-checkbox--label-color - Label text (default: --ds-color-text-primary)
 * @cssprop --ds-checkbox--helper-color - Helper text (default: --ds-color-text-secondary)
 */
function CheckboxView({
  checked,
  disabled,
  indeterminate,
  required,
  label,
  helperText,
  labelPosition,
  name,
  value,
  requiredMessage,
}: InferProps<typeof CheckboxT>) {
  const internals = useFormField();
  const boxRef = useRef<HTMLDivElement>();
  const [, setChecked] = useProp<boolean>("checked");
  const [, setIndeterminate] = useProp<boolean>("indeterminate");
  const [initial] = useState(() => ({
    checked: Boolean(checked),
    indeterminate: Boolean(indeterminate),
  }));
  const fieldsetDisabled = useFieldsetDisabled();
  const isDisabled = Boolean(disabled || fieldsetDisabled);

  const dispatchChange = useEvent<CheckboxChangeDetail>("ds-change", {
    bubbles: true,
    composed: true,
  });

  useFormReset(() => {
    setChecked(initial.checked);
    setIndeterminate(initial.indeterminate);
  });

  useEffect(() => {
    internals.setFormValue(checked ? value || CheckboxT.value.value() : null);
    if (required && !checked) {
      internals.setValidity(
        { valueMissing: true },
        requiredMessage || CheckboxT.requiredMessage.value(),
        boxRef.current,
      );
    } else {
      internals.setValidity({});
    }
  }, [checked, value, required, requiredMessage]);

  const toggle = (e: Event) => {
    e.stopPropagation();
    if (isDisabled) return;
    const next = indeterminate ? true : !checked;
    setChecked(next);
    setIndeterminate(false);
    const detail = { checked: next, value: value ?? "", name: name ?? "" };
    dispatchChange(detail);
  };

  const hasText = label || helperText;

  return (
    <host shadowDom>
      <div
        ref={boxRef}
        className={`ds-checkbox-wrapper${labelPosition === "left" ? " label-left" : ""}`}
        role="checkbox"
        aria-checked={indeterminate ? "mixed" : checked ? "true" : "false"}
        aria-disabled={isDisabled ? "true" : undefined}
        aria-required={required ? "true" : undefined}
        // the label names the box; the helper text describes it (not part of the name)
        aria-labelledby={label ? "label" : undefined}
        aria-describedby={helperText ? "helper" : undefined}
        tabindex={isDisabled ? "-1" : "0"}
        onclick={toggle}
        onkeydown={(e: KeyboardEvent) => {
          if (e.key === " " || e.key === "Enter") {
            e.preventDefault();
            toggle(e);
          }
        }}
      >
        <div className="ds-checkbox-box">
          <ds-icon
            className="ds-checkbox-icon"
            name={indeterminate ? "minus" : "check"}
            size={16}
          ></ds-icon>
        </div>

        {hasText && (
          <div className="ds-checkbox-text">
            {label && (
              <span id="label" className="ds-checkbox-label">
                {label}
              </span>
            )}
            {helperText && (
              <span id="helper" className="ds-checkbox-helper">
                {helperText}
              </span>
            )}
          </div>
        )}
      </div>
    </host>
  );
}

export const Checkbox = c(CheckboxView, { props: CheckboxT, styles: [checkboxStyle], form: true });
