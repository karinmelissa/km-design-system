export const ChipPropsType = {
  ariaLabel: {
    type: String,
    reflect: true,
    value: (): string => "",
  },
  /**
   * Extra description, passed on to the inner button. ds-tooltip sets it on its trigger,
   * so a tooltip around a ds-chip is announced.
   */
  ariaDescription: String,
  selected: {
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
