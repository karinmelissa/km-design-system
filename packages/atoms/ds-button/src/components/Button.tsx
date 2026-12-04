import { c, css, useFormDisabled, useInternals, useState, type InferProps } from "atomico";
import { customProperties } from "../button.style";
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
  const [fieldsetDisabled, setFieldsetDisabled] = useState(false);
  useFormDisabled((value: boolean) => setFieldsetDisabled(Boolean(value)));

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

const ButtonStyles = [
  css`
    button,
    a {
      background-color: var(--ds-button--background);
      color: var(--ds-button--color);
      border-radius: var(--ds-globals-border-radius-400, 32px);
      border-style: solid;
      border-width: var(--ds-button--border-width);
      border-color: var(--ds-button--border-color);
      text-align: center;
      vertical-align: middle;
      display: flex;
      gap: 0.5rem;
      align-items: center;
      justify-content: center;
      box-sizing: border-box;
      text-decoration: none;
      position: relative;
      font-family: var(--ds-globals-font-family-primary, inherit);
      font-size: 16px;
      font-weight: 500;
      line-height: 24px;

      .label {
        font: inherit;
      }
    }

    button:enabled,
    a[href] {
      cursor: pointer;
    }

    button:active,
    a[href]:active {
      color: var(--ds-button--color-active);
      background: var(--ds-button--background-active);
      border-color: var(--ds-button--border-color-active);
    }

    button:focus-visible,
    a:focus-visible {
      color: var(--ds-button--color-focus);
      background: var(--ds-button--background-focus);
      border: var(--ds-button--border-width-focus) solid var(--ds-button--border-color-focus);
      outline: none;
    }

    button:disabled,
    a[aria-disabled="true"] {
      background-color: var(--ds-button--background-disabled);
      color: var(--ds-button--color-disabled);
      border-color: var(--ds-button--border-color-disabled);
      border-width: var(--ds-button--border-width, 0px);
      cursor: not-allowed;
      pointer-events: none;
    }

    button:hover:enabled:not(:active),
    a[href]:hover:not(:active) {
      background-color: var(--ds-button--background-hover);
      color: var(--ds-button--color-hover);
      border-color: var(--ds-button--border-color-hover);
    }

    :host([disabled]) {
      pointer-events: none;
    }

    /* loading: the label keeps naming the button but only the spinner is visible */
    .is-loading .label {
      position: absolute;
      width: 1px;
      height: 1px;
      overflow: hidden;
      clip-path: inset(50%);
      white-space: nowrap;
    }

    ::slotted([slot="start"]),
    ::slotted([slot="end"]) {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 16px;
      height: 16px;
      flex-shrink: 0;
      color: inherit;
      fill: currentColor;
    }
    .button-size__sm {
      padding: 8px 16px;
    }

    .button-size__md {
      padding: 12px 24px;
    }

    .button-size__lg {
      padding: 16px 32px;
    }

    .button--icon.button-size__sm {
      padding: 8px;
    }
    .button--icon.button-size__md {
      padding: 12px;
    }

    .button--icon.button-size__lg {
      padding: 16px;
    }

    .spinner {
      border: 2px solid var(--ds-button--color-disabled, currentColor);
      border-top: 2px solid var(--ds-button--color, currentColor);
      border-radius: 50%;
      width: 20px;
      height: 20px;
      animation: spin 0.8s linear infinite;
    }

    @keyframes spin {
      0% {
        transform: rotate(0deg);
      }
      100% {
        transform: rotate(360deg);
      }
    }
  `,
];

export const Button = c(ButtonView, { props: ButtonT, styles: ButtonStyles, form: true });
