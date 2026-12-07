import {
  c,
  useEvent,
  useState,
  useEffect,
  useProp,
  useRef,
  useFormReset,
  type InferProps,
} from "atomico";
import { useFieldsetDisabled, useFormField } from "@karinmelissa/ds-core";
import { inputStyle } from "../css/input.style";
import { InputT } from "./Input.type";

/**
 * Text field with label, helper message, validation states and a password toggle, in
 * KM's anatomy: the label above a box on surface-raised (44 px high or more), the helper
 * text below. Form-associated: submits `name=value`, restores its initial value on form
 * reset, follows a disabled fieldset and reports the native constraints of its input.
 *
 * @cssprop --ds-input--width - Width of the field (default: 320px)
 * @cssprop --ds-input--background - Box background (default: --ds-color-surface-raised)
 * @cssprop --ds-input--border-color - Box border (default: --ds-color-border-control)
 * @cssprop --ds-input--border-width - Box border width (default: --ds-border-width)
 * @cssprop --ds-input--radius - Box corner radius (default: --ds-radius-control)
 * @cssprop --ds-input--text-color - Typed text (default: --ds-color-text-primary)
 * @cssprop --ds-input--label-color - Label (default: --ds-color-text-primary)
 * @cssprop --ds-input--helper-color - Helper text (default: --ds-color-text-secondary)
 */
function InputView({
  type,
  placeholder,
  state,
  disabled,
  label,
  helperText,
  autocapitalize,
  showPasswordLabel,
  hidePasswordLabel,
  ...props
}: InferProps<typeof InputT>) {
  const internals = useFormField();
  const [, setValue] = useProp<string>("value");
  const [visible, setVisible] = useState<boolean>(false);
  const [initialValue] = useState(() => props.value ?? "");
  const fieldsetDisabled = useFieldsetDisabled();
  const fieldRef = useRef<HTMLInputElement>();
  const isDisabled = Boolean(disabled || fieldsetDisabled);

  const dispatchInput = useEvent<string>("ds-input", { bubbles: true, composed: true });
  const dispatchChange = useEvent<string>("ds-change", { bubbles: true, composed: true });

  useFormReset(() => setValue(initialValue));

  // form value and validity mirror the inner <input> after every render
  useEffect(() => {
    const field = fieldRef.current;
    internals.setFormValue(props.value || null);
    if (!field) return;
    if (field.validity.valid) internals.setValidity({});
    else internals.setValidity(field.validity, field.validationMessage, field);
  });

  const handleChangeInput = (e: Event) => {
    const text = (e.target as HTMLInputElement).value;
    setValue(text);
    dispatchChange(text);
  };

  // the native `input` event is composed: it keeps bubbling out of the host, as with a
  // native field; `change` is not composed and stays inside the shadow root
  const handleOnInput = (e: Event) => {
    const text = (e.target as HTMLInputElement).value;
    setValue(text);
    dispatchInput(text);
  };

  return (
    <host shadowDom={true}>
      <div className="field">
        {label && (
          <label id="label" className="label" htmlFor="field">
            {label}
          </label>
        )}
        <div className="box">
          <slot name="start"></slot>
          <input
            ref={fieldRef}
            type={type === "password" ? (!visible ? "password" : "text") : type}
            id="field"
            aria-describedby={helperText ? "helper" : undefined}
            aria-invalid={state === "error" ? "true" : undefined}
            value={props.value}
            placeholder={placeholder}
            disabled={isDisabled}
            name={props.name}
            dirName={props.dirname}
            pattern={props.pattern}
            required={props.required}
            readOnly={props.readOnly}
            autocomplete={props.autocomplete as AutoFill}
            autofocus={props.autofocus}
            maxLength={props.maxLength}
            minLength={props.minLength}
            autocapitalize={autocapitalize}
            // attribute, not property: Firefox desktop does not reflect the inputMode property
            inputmode={props.inputMode}
            spellcheck={props.spellcheck}
            size={props.size}
            onchange={(e: Event) => handleChangeInput(e)}
            oninput={(e: Event) => handleOnInput(e)}
          />
          {type === "password" ? (
            <button
              type="button"
              className="password-toggle"
              aria-label={
                visible
                  ? hidePasswordLabel || InputT.hidePasswordLabel.value()
                  : showPasswordLabel || InputT.showPasswordLabel.value()
              }
              aria-pressed={visible ? "true" : "false"}
              disabled={isDisabled}
              onclick={() => setVisible(!visible)}
            >
              <ds-icon name={visible && !isDisabled ? "eye" : "eye-off"} size={20}></ds-icon>
            </button>
          ) : (
            <slot name="end"></slot>
          )}
        </div>
        {helperText && (
          <span id="helper" className="helper">
            {helperText}
          </span>
        )}
      </div>
    </host>
  );
}

export const Input = c(InputView, {
  props: InputT,
  styles: [inputStyle],
  form: true,
});
