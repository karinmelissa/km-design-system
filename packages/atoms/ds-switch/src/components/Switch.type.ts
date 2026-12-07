export const SwitchT = {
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
  /** Field name used when the form is submitted. */
  name: {
    type: String,
    reflect: true,
    value: (): string => "",
  },
  /** Value submitted while the switch is on. */
  value: {
    type: String,
    reflect: true,
    value: (): string => "on",
  },
  /** Visible text beside the track; it names the switch. */
  label: {
    type: String,
    reflect: true,
    value: (): string => "",
  },
  /** Accessible name when there is no visible `label` (an icon-only theme toggle). */
  ariaLabel: {
    type: String,
    reflect: true,
    value: (): string => "",
  },
  size: {
    type: String,
    reflect: true,
    value: (): "md" | "sm" => "md",
  },
};
