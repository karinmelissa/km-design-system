export const RadioGroupT = {
  /** Field name used when the form is submitted. */
  name: {
    type: String,
    reflect: true,
    value: (): string => "",
  },
  /** Value of the checked option; `""` when none is checked. */
  value: {
    type: String,
    reflect: true,
    value: (): string => "",
  },
  /** Legend of the group, in the label text style; it names the group. */
  label: {
    type: String,
    reflect: true,
    value: (): string => "",
  },
  helperText: {
    type: String,
    reflect: true,
    value: (): string => "",
  },
  state: {
    type: String,
    reflect: true,
    value: (): "default" | "error" => "default",
  },
  required: {
    type: Boolean,
    reflect: true,
    value: (): boolean => false,
  },
  disabled: {
    type: Boolean,
    reflect: true,
    value: (): boolean => false,
  },
  /** Validation message when `required` and no option is checked. */
  requiredMessage: {
    type: String,
    value: (): string => "Selecciona una opción.",
  },
};
