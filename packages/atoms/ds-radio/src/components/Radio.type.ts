export const RadioT = {
  /** Value the group takes when this option is checked. */
  value: {
    type: String,
    reflect: true,
    value: (): string => "",
  },
  /** Visible text of the option; it is also its accessible name. */
  label: {
    type: String,
    reflect: true,
    value: (): string => "",
  },
  /** Set by the group from its `value`; read it, do not set it. */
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
};
