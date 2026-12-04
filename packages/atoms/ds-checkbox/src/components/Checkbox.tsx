import {
  c,
  useProp,
  useEvent,
  useRef,
  useState,
  useEffect,
  useFormReset,
  useFormDisabled,
} from "atomico";
import { CheckboxT } from "./Checkbox.type";
import { useFormField } from "./form";
import { checkboxStyle } from "../css/checkbox.style";

export type CheckboxChangeDetail = { checked: boolean; value: string; name: string };

/**
 * Checkbox with label, helper text and indeterminate state. Form-associated: submits
 * `name=value` while checked, restores its initial state on form reset and reports
 * `required` to the form.
 */
export const Checkbox = c(
  ({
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
  }) => {
    const internals = useFormField();
    const boxRef = useRef<HTMLDivElement>();
    const [, setChecked] = useProp<boolean>("checked");
    const [, setIndeterminate] = useProp<boolean>("indeterminate");
    const [initial] = useState(() => ({
      checked: Boolean(checked),
      indeterminate: Boolean(indeterminate),
    }));
    const [fieldsetDisabled, setFieldsetDisabled] = useState(false);
    const isDisabled = Boolean(disabled || fieldsetDisabled);

    const dispatchChange = useEvent<CheckboxChangeDetail>("ds-change", {
      bubbles: true,
      composed: true,
    });

    useFormReset(() => {
      setChecked(initial.checked);
      setIndeterminate(initial.indeterminate);
    });
    useFormDisabled((state: boolean) => setFieldsetDisabled(Boolean(state)));

    useEffect(() => {
      internals.setFormValue(checked ? value || "on" : null);
      if (required && !checked) {
        internals.setValidity(
          { valueMissing: true },
          requiredMessage || "Marca esta casilla para continuar.",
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
            {/* checkmark icon */}
            <svg
              className="ds-checkbox-icon ds-checkbox-icon--check"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 14 14"
              fill="none"
            >
              <path
                d="M2 7L5.5 10.5L12 3.5"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
            {/* indeterminate icon */}
            <svg
              className="ds-checkbox-icon ds-checkbox-icon--indeterminate"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 14 14"
              fill="none"
            >
              <path d="M2 7H12" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
            </svg>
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
  },
  { props: CheckboxT, styles: [checkboxStyle], form: true },
);
