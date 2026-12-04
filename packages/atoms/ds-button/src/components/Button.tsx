import { c, useInternals, type InferProps } from "atomico";
import { useFieldsetDisabled } from "@karinmelissa/ds-core";
import { ButtonStyles, customProperties } from "../css/button.style";
import { ButtonT } from "./Button.type";

/**
 * Button or link (with `href`) in three variants, five states and three sizes.
 * Form-associated: `type="submit"` submits its form (running validation) and
 * `type="reset"` resets it; a disabled `<fieldset>` disables it.
 */
function ButtonView({
  type,
  variant,
  size,
  state,
  disabled,
  href,
  loading,
  icon,
  ariaLabel,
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
      <style>{customProperties(variant ?? "primary", state ?? "default")}</style>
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
          aria-busy={loading ? "true" : undefined}
        >
          {content}
        </a>
      ) : (
        <button
          className={className}
          type="button"
          disabled={isDisabled}
          aria-label={ariaLabel || undefined}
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
