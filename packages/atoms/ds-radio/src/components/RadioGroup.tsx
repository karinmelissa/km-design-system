import {
  c,
  useEffect,
  useEvent,
  useFormReset,
  useHost,
  useProp,
  useRef,
  useState,
  type InferProps,
} from "atomico";
import { useFieldsetDisabled, useFormField } from "@karinmelissa/ds-core";
import { RadioGroupT } from "./RadioGroup.type";
import { radioGroupStyle } from "../css/radio-group.style";

export type RadioGroupChangeDetail = { value: string; name: string };

type RadioElement = HTMLElement & { value: string; checked: boolean; disabled: boolean };

const NEXT = ["ArrowDown", "ArrowRight"];
const PREVIOUS = ["ArrowUp", "ArrowLeft"];

/**
 * Single choice among `<ds-radio>` options (APG radio group). Form-associated: submits
 * `name=value`, restores its initial value on form reset and reports `required`. Only the
 * checked option (or the first enabled one) is in the tab order; the arrow keys move and
 * select, wrapping at the ends and skipping disabled options.
 *
 * @cssprop --ds-radio--group-label-color - Legend (default: --ds-color-text-label)
 * @cssprop --ds-radio--group-helper-color - Helper text (default: --ds-color-text-secondary)
 */
function RadioGroupView({
  name,
  value,
  label,
  helperText,
  state,
  required,
  disabled,
  requiredMessage,
}: InferProps<typeof RadioGroupT>) {
  const host = useHost();
  const internals = useFormField();
  const groupRef = useRef<HTMLDivElement>();
  const [, setValue] = useProp<string>("value");
  const [initial] = useState(() => value ?? "");
  const [radios, setRadios] = useState<RadioElement[]>([]);
  const fieldsetDisabled = useFieldsetDisabled();
  const isDisabled = Boolean(disabled || fieldsetDisabled);

  const dispatchChange = useEvent<RadioGroupChangeDetail>("ds-change", {
    bubbles: true,
    composed: true,
  });

  const readRadios = () =>
    setRadios([...(host.current as HTMLElement).querySelectorAll<RadioElement>("ds-radio")]);

  useEffect(readRadios, []);

  useFormReset(() => setValue(initial));

  // checked state and the single tab stop follow the value
  useEffect(() => {
    const selected = value ? radios.find((r) => r.value === value) : undefined;
    const tabStop = selected && !selected.disabled ? selected : radios.find((r) => !r.disabled);
    for (const radio of radios) {
      radio.checked = radio === selected;
      radio.setAttribute("tabindex", !isDisabled && radio === tabStop ? "0" : "-1");
    }
  }, [radios, value, isDisabled]);

  useEffect(() => {
    internals.setFormValue(value || null);
    if (required && !value) {
      internals.setValidity(
        { valueMissing: true },
        requiredMessage || RadioGroupT.requiredMessage.value(),
        groupRef.current,
      );
    } else {
      internals.setValidity({});
    }
  }, [value, required, requiredMessage]);

  const select = (radio: RadioElement) => {
    radio.focus();
    if (radio.value === value) return;
    setValue(radio.value);
    dispatchChange({ value: radio.value, name: name ?? "" });
  };

  const optionOf = (e: Event) => (e.target as Element).closest?.("ds-radio") as RadioElement | null;

  const onClick = (e: MouseEvent) => {
    const radio = optionOf(e);
    if (!radio || isDisabled || radio.disabled) return;
    select(radio);
  };

  const onKeyDown = (e: KeyboardEvent) => {
    const radio = optionOf(e);
    if (!radio || isDisabled) return;
    const enabled = radios.filter((r) => !r.disabled);
    const at = enabled.indexOf(radio);
    let next: RadioElement | undefined;
    if (NEXT.includes(e.key)) next = enabled[(at + 1) % enabled.length];
    else if (PREVIOUS.includes(e.key)) next = enabled[(at - 1 + enabled.length) % enabled.length];
    else if (e.key === " " && !radio.disabled) next = radio;
    if (!next) return;
    e.preventDefault();
    select(next);
  };

  return (
    <host shadowDom onclick={onClick} onkeydown={onKeyDown}>
      <div
        ref={groupRef}
        className="ds-radio-group"
        part="base"
        role="radiogroup"
        aria-labelledby={label ? "label" : undefined}
        aria-describedby={helperText ? "helper" : undefined}
        aria-required={required ? "true" : undefined}
        aria-invalid={state === "error" ? "true" : undefined}
        aria-disabled={isDisabled ? "true" : undefined}
      >
        {label && (
          <span id="label" className="ds-radio-group-label">
            {label}
          </span>
        )}
        <div className="ds-radio-group-options" part="options">
          <slot onslotchange={readRadios}></slot>
        </div>
        {helperText && (
          <span id="helper" className="ds-radio-group-helper">
            {helperText}
          </span>
        )}
      </div>
    </host>
  );
}

export const RadioGroup = c(RadioGroupView, {
  props: RadioGroupT,
  styles: [radioGroupStyle],
  form: true,
});
