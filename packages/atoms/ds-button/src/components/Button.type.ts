export const ButtonT = {
  /** Accessible name; needed for icon-only buttons. */
  ariaLabel: String,
  /**
   * Extra description, passed on to the inner button or link. ds-tooltip sets it on its
   * trigger, so a tooltip around a ds-button is announced.
   */
  ariaDescription: String,
  /**
   * What the button does in a form: `submit` calls `requestSubmit()` (validation runs, the
   * `submit` event's `submitter` is `null`), `reset` resets the form, `button` (default) nothing.
   */
  type: {
    type: String,
    reflect: true,
    value: (): "button" | "submit" | "reset" => "button",
  },
  /** KM variant. The calls to action `cta-1`, `cta-2`, `cta-3` are for one action per view. */
  variant: {
    type: String,
    reflect: true,
    value: (): "primary" | "secondary" | "tertiary" | "cta-1" | "cta-2" | "cta-3" => "primary",
  },
  size: {
    type: String,
    reflect: true,
    value: (): "lg" | "md" | "sm" => "md",
  },
  /**
   * @deprecated 4.0: KM has no state buttons; use a variant (a CTA for emphasis). Still maps
   * error, warning, success and info to the feedback roles; removed in 5.0.
   */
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
