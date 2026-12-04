export const SelectOptionT = {
  key: { type: String, reflect: true, value: (): string => "" },
  value: { type: String, reflect: true, value: (): string => "" },
  label: { type: String, reflect: true, value: (): string => "" },
  selected: { type: Boolean, reflect: true, value: (): boolean => false },
  active: { type: Boolean, reflect: true, value: (): boolean => false },
};
