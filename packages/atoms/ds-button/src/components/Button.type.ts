export const ButtonT = {
  /** Accessible name; needed for icon-only buttons. */
  ariaLabel: String,
  /** Has no effect: the element submits no value (removed in 3.0). */
  name: String,
  /**
   * What the button does in a form: `submit` calls `requestSubmit()` (validation runs, the
   * `submit` event's `submitter` is `null`), `reset` resets the form, `button` (default) nothing.
   */
  type: {
    type: String,
    reflect: true,
    value: (): "button" | "submit" | "reset" => "button",
  },
  variant: {
    type: String,
    reflect: true,
    value: (): "primary" | "secondary" | "tertiary" => "primary",
  },
  size: {
    type: String,
    reflect: true,
    value: (): "lg" | "md" | "sm" => "md",
  },
  state: {
    type: String,
    reflect: true,
    value: (): "default" | "error" | "warning" | "success" | "info" => "default",
  },
  disabled: {
    type: Boolean,
    reflect: true,
    value: (): boolean => false,
  },
  /** Renders a link. With `disabled` or `loading` the link has no `href` and is not operable. */
  href: {
    type: String,
    reflect: true,
    value: (): string => "",
  },
  /** Shows a spinner, keeps the label as the accessible name and blocks activation. */
  loading: {
    type: Boolean,
    reflect: true,
    value: (): boolean => false,
  },
  icon: { type: Boolean, reflect: true, value: (): boolean => false },
};
