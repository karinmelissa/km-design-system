/** One entry of ds-select `options`. `selected` sets the initial value. */
export type SelectOptionData = {
  value: string;
  label: string;
  selected?: boolean;
};

export const SelectT = {
  required: {
    type: Boolean,
    reflect: true,
    value: (): boolean => false,
  },
  variant: {
    type: String,
    reflect: true,
    value: (): "string" | "number" => "string",
  },
  /** Accessible name when there is no `label`. */
  ariaLabel: {
    type: String,
    reflect: true,
    value: (): string => "",
  },
  /** Name submitted with the form (the element is form-associated). */
  name: {
    type: String,
    reflect: true,
    value: (): string => "",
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
  isOpen: {
    type: Boolean,
    reflect: true,
    value: (): boolean => false,
  },
  /** Validation look: `error` shows the error colours and sets `aria-invalid`. */
  state: {
    type: String,
    reflect: true,
    value: (): "default" | "error" => "default",
  },
  disabled: {
    type: Boolean,
    reflect: true,
    value: (): boolean => false,
  },
  options: {
    type: Array,
    reflect: true,
    value: (): Array<{ value: string; label: string; selected?: boolean }> => [],
  },
  isFilterable: {
    type: Boolean,
    reflect: true,
    value: (): boolean => false,
  },
  placeholder: {
    type: String,
    reflect: true,
    value: (): string => "",
  },
  value: {
    type: String,
    reflect: true,
    value: (): string => "",
  },
  /** Validation message when `required` and nothing is selected (2.x default: Spanish). */
  requiredMessage: {
    type: String,
    value: (): string => "Selecciona una opción.",
  },
};
