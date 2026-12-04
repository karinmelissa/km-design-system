import {
  c,
  useEvent,
  useState,
  useEffect,
  useProp,
  useRef,
  useFormReset,
  useFormDisabled,
  type InferProps,
} from "atomico";
import { InputHostStyle, InputStyle } from "../css/input.style";
import { InputT } from "./Input.type";
import { useFormField } from "./form";

/**
 * Text field with label, helper message, validation states and a password toggle.
 * Form-associated: submits `name=value`, restores its initial value on form reset,
 * follows a disabled fieldset and reports the native constraints of its input.
 */
function InputView({
  type,
  placeholder,
  state,
  disabled,
  label,
  helperMessage,
  autocapitalize,
  showPasswordLabel,
  hidePasswordLabel,
  ...props
}: InferProps<typeof InputT>) {
  const internals = useFormField();
  const [, setValue] = useProp<string>("value");
  const [visible, setVisible] = useState<boolean>(false);
  const [initialValue] = useState(() => props.value ?? "");
  const [fieldsetDisabled, setFieldsetDisabled] = useState(false);
  const fieldRef = useRef<HTMLInputElement>();
  const isDisabled = Boolean(disabled || fieldsetDisabled);

  const dispatchInput = useEvent<string>("ds-input", { bubbles: true, composed: true });
  const dispatchChange = useEvent<string>("ds-change", { bubbles: true, composed: true });
  /** @deprecated 1.x names, dispatched until 3.0 */
  const dispatchLegacyInput = useEvent<string>("OnInput", { bubbles: true, composed: true });
  const dispatchLegacyChange = useEvent<string>("OnChange", { bubbles: true, composed: true });

  useFormReset(() => setValue(initialValue));
  useFormDisabled((state: boolean) => setFieldsetDisabled(Boolean(state)));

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
    dispatchLegacyChange(text);
  };

  // the native `input` event is composed: it keeps bubbling out of the host, as with a
  // native field; `change` is not composed and stays inside the shadow root
  const handleOnInput = (e: Event) => {
    const text = (e.target as HTMLInputElement).value;
    setValue(text);
    dispatchInput(text);
    dispatchLegacyInput(text);
  };

  return (
    <host shadowDom={true}>
      <div className="input-wrapper">
        <fieldset>
          <legend
            id="label"
            className={isDisabled ? "font-small-style disabled" : "font-small-style"}
          >
            {label}
          </legend>
          <div>
            {" "}
            <slot name="start"></slot>
          </div>
          <input
            ref={fieldRef}
            type={type === "password" ? (!visible ? "password" : "text") : type}
            id={props.inputId}
            aria-labelledby={label ? "label" : undefined}
            aria-describedby={helperMessage ? "helper" : undefined}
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
            inputMode={props.inputMode}
            spellcheck={props.spellcheck}
            size={props.size}
            onchange={(e: Event) => handleChangeInput(e)}
            oninput={(e: Event) => handleOnInput(e)}
          />
          {type === "password" ? (
            <div className="icon-end">
              <button
                type="button"
                className="password-toggle"
                aria-label={
                  visible
                    ? hidePasswordLabel || "Ocultar contraseña"
                    : showPasswordLabel || "Mostrar contraseña"
                }
                aria-pressed={visible ? "true" : "false"}
                disabled={isDisabled}
                onclick={() => setVisible(!visible)}
              >
                <ds-icon name={visible && !isDisabled ? "eye" : "eye-off"}></ds-icon>
              </button>
            </div>
          ) : (
            <div className="icon-end">
              <slot name="end"></slot>
            </div>
          )}
        </fieldset>
      </div>
      <div className="helper-container">
        <span id="helper" className="font-small-style">
          {" "}
          {helperMessage}{" "}
        </span>
      </div>
    </host>
  );
}

export const Input = c(InputView, {
  props: InputT,
  styles: [InputHostStyle, InputStyle],
  form: true,
});
