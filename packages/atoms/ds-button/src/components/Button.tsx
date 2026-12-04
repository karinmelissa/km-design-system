import { c, css, type InferProps } from "atomico";
import { customProperties } from "../button.style";

const ButtonProps = {
  ariaLabel: String,
  name: String,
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
  href: {
    type: String,
    reflect: true,
    value: (): string => "",
  },
  loading: {
    type: Boolean,
    reflect: true,
    value: (): boolean => false,
  },
  icon: { type: Boolean, reflect: true, value: (): boolean => false },
};

/** Button or link (with `href`) in three variants, five states and three sizes. */
function ButtonView({
  variant,
  size,
  state,
  disabled,
  href,
  loading,
  icon,
  ariaLabel,
  name,
}: InferProps<typeof ButtonProps>) {
  const Tag = href ? "a" : "button";
  const isDisabled = disabled || loading;

  return (
    <host shadowDom>
      <style>{customProperties(variant ?? "primary", state ?? "default")}</style>
      <Tag
        className={`button-size__${size} ${loading ? "is-loading" : ""} ${icon ? "button--icon" : ""}`}
        disabled={!href ? isDisabled : undefined}
        href={href || undefined}
        name={!href && name ? name : undefined}
        aria-label={ariaLabel || undefined}
        aria-busy={loading ? "true" : undefined}
      >
        {loading ? (
          <span className="spinner"></span>
        ) : (
          <>
            {icon ? (
              <>
                <slot name="start"></slot>
                <slot name="end"></slot>
              </>
            ) : (
              <>
                <slot name="start"></slot>
                <span className="label">
                  <slot></slot>
                </span>
                <slot name="end"></slot>
              </>
            )}
          </>
        )}
      </Tag>
    </host>
  );
}

/* Estilos */
const ButtonStyles = [
  css`
    button,
    a {
      background-color: var(--background);
      color: var(--color);
      border-radius: var(--border-radius, 32px);
      border-style: var(--border-style);
      border-width: var(--border-width);
      border-color: var(--border-color);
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
    a:enabled {
      cursor: pointer;
    }

    button:active,
    a:active {
      color: var(--color-active);
      background: var(--background-active);
      border-color: var(--border-color-active);
    }

    button:focus-visible,
    a:focus-visible {
      color: var(--color-focus);
      background: var(--background-focus);
      border: var(--border-width-focus) solid var(--border-color-focus);
      outline: none;
    }

    button:disabled,
    a[aria-busy="true"] {
      background-color: var(--background-disabled);
      color: var(--color-disabled);
      border-color: var(--border-color-disabled);
      border-width: var(--border-width-disabled, 0px);
      cursor: not-allowed;
      pointer-events: none;
    }

    button:hover:enabled:not(:active),
    a:hover:not([aria-busy="true"]) {
      background-color: var(--background-hover);
      color: var(--color-hover);
      border-color: var(--border-color-hover);
    }

    :host([disabled]) {
      pointer-events: none;
    }

    ::slotted([slot="start"]),
    ::slotted([slot="end"]) {
      display: block;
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
      border: 2px solid var(--color-disabled, currentColor);
      border-top: 2px solid var(--color, currentColor);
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

export const Button = c(ButtonView, { props: ButtonProps, styles: ButtonStyles });
