import { c, useInternals, type InferProps } from "atomico";
import { useFieldsetDisabled } from "@karinmelissa/ds-core";
import { ButtonStyles } from "../css/button.style";
import { ButtonT } from "./Button.type";

/**
 * Button or link (with `href`) in the KM variants: primary, secondary, tertiary and
 * the calls to action cta-1, cta-2 and cta-3 (one per view), in three sizes, always at
 * least 44 px high. Form-associated: `type="submit"` submits its form (running
 * validation) and `type="reset"` resets it; a disabled `<fieldset>` disables it.
 *
 * @cssprop --ds-button--background - Background of the variant (default: its role, e.g. --ds-color-action)
 * @cssprop --ds-button--background-hover - Background on hover (default: the computed hover role)
 * @cssprop --ds-button--background-active - Background while pressed (default: the computed active role)
 * @cssprop --ds-button--color - Text and icon colour (default: the variant's on-colour)
 * @cssprop --ds-button--border-color - Border colour (default: transparent; --ds-color-border for secondary)
 * @cssprop --ds-button--border-width - Border width, also the tertiary underline (default: --ds-border-width)
 * @cssprop --ds-button--radius - Corner radius (default: --ds-radius-control)
 */
function ButtonView({
  type,
  size,
  disabled,
  href,
  loading,
  icon,
  ariaLabel,
  ariaDescription,
}: InferProps<typeof ButtonT>) {
  const internals = useInternals();
  const fieldsetDisabled = useFieldsetDisabled();

  const isLink = Boolean(href);
  const isDisabled = Boolean(disabled || loading || fieldsetDisabled);

  // Enter and Space on the inner <button> also produce a click
  const handleClick = () => {
    if (isDisabled) return;
    if (type === "submit") internals.form?.requestSubmit();
    else if (type === "reset") internals.form?.reset();
  };

  const className = `button-size__${size} ${loading ? "is-loading" : ""} ${icon ? "button--icon" : ""}`;
  const content = (
    <>
      {loading && <span className="spinner" aria-hidden="true"></span>}
      {!loading && <slot name="start"></slot>}
      {!icon && (
        // while loading the label stays in the accessibility tree, visually hidden
        <span className="label">
          <slot></slot>
        </span>
      )}
      {!loading && <slot name="end"></slot>}
    </>
  );

  return (
    <host shadowDom>
      {isLink ? (
        // disabled link pattern: no href (not operable), role="link" + aria-disabled keep it announced
        // eslint-disable-next-line jsx-a11y/anchor-is-valid
        <a
          className={className}
          href={isDisabled ? undefined : href}
          role={isDisabled ? "link" : undefined}
          aria-disabled={isDisabled ? "true" : undefined}
          tabindex={isDisabled ? "-1" : undefined}
          aria-label={ariaLabel || undefined}
          aria-description={ariaDescription || undefined}
          aria-busy={loading ? "true" : undefined}
        >
          {content}
        </a>
      ) : (
        // aria-description is a global ARIA 1.3 attribute that aria-query does not list yet
        // eslint-disable-next-line jsx-a11y/role-supports-aria-props
        <button
          className={className}
          type="button"
          disabled={isDisabled}
          aria-label={ariaLabel || undefined}
          aria-description={ariaDescription || undefined}
          aria-busy={loading ? "true" : undefined}
          onclick={handleClick}
        >
          {content}
        </button>
      )}
    </host>
  );
}

export const Button = c(ButtonView, { props: ButtonT, styles: ButtonStyles, form: true });
