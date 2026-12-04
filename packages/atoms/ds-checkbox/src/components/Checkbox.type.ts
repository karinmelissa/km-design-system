export const CheckboxT = {
  checked: {
    type: Boolean,
    reflect: true,
    value: (): boolean => false,
  },
  disabled: {
    type: Boolean,
    reflect: true,
    value: (): boolean => false,
  },
  indeterminate: {
    type: Boolean,
    reflect: true,
    value: (): boolean => false,
  },
  required: {
    type: Boolean,
    reflect: true,
    value: (): boolean => false,
  },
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
  labelPosition: {
    type: String,
    reflect: true,
    value: (): "left" | "right" => "right",
  },
  name: {
    type: String,
    reflect: true,
    value: (): string => "",
  },
  value: {
    type: String,
    reflect: true,
    value: (): string => "on",
  },
  /** Validation message when `required` and unchecked (2.x default: Spanish). */
  requiredMessage: {
    type: String,
    value: (): string => "Marca esta casilla para continuar.",
  },
};
