import { useFormDisabled, useHost, useInternals, useState } from "atomico";

/**
 * Form-associated element API: attaches ElementInternals and exposes on the host the
 * members a native field has (`form`, `validity`, `validationMessage`, `willValidate`,
 * `checkValidity()`, `reportValidity()`), so forms and consumers treat it like one.
 * The component must be created with `c(view, { form: true })`.
 */
export function useFormField(): ElementInternals {
  const host = useHost();
  const internals = useInternals();
  useState(() => {
    const element = host.current as HTMLElement;
    Object.defineProperties(element, {
      form: { configurable: true, get: () => internals.form },
      validity: { configurable: true, get: () => internals.validity },
      validationMessage: { configurable: true, get: () => internals.validationMessage },
      willValidate: { configurable: true, get: () => internals.willValidate },
      checkValidity: { configurable: true, value: () => internals.checkValidity() },
      reportValidity: { configurable: true, value: () => internals.reportValidity() },
    });
    return true;
  });
  return internals;
}

/**
 * Whether an ancestor `<fieldset disabled>` disables the element. Combine it with the
 * element's own `disabled` prop, which it does not change (as with native fields).
 */
export function useFieldsetDisabled(): boolean {
  const [fieldsetDisabled, setFieldsetDisabled] = useState(false);
  useFormDisabled((value: boolean) => setFieldsetDisabled(Boolean(value)));
  return fieldsetDisabled;
}
