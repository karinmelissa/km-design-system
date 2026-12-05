import { css } from "atomico";

// KM Modal: a panel on surface-raised with a border line and the style's container radius,
// no shadow, at most 520 px wide (24 px margin on small screens), the 6 px signature
// stripe (accent-1, accent-2, accent-3) on top, title in heading-3, actions on the right.
export const ModalStyles = [
  css`
    .modal {
      box-sizing: border-box;
      width: calc(100% - 2 * var(--ds-space-6, 1.5rem));
      max-width: var(--ds-modal--max-width, 520px);
      max-height: calc(100% - 2 * var(--ds-space-6, 1.5rem));
      margin: auto;
      padding: 0;
      overflow: auto;
      flex-direction: column;
      background: var(--ds-modal--background, var(--ds-color-surface-raised, #fbf9f4));
      color: var(--ds-color-text-primary, #17181c);
      border: var(--ds-modal--border-width, var(--ds-border-width, 1.5px)) solid
        var(--ds-modal--border-color, var(--ds-color-border, #17181c));
      border-radius: var(--ds-modal--radius, var(--ds-radius-container, 0));
      font-family: var(--ds-type-body-family, "Space Grotesk", system-ui, sans-serif);
    }
    /* only when open: a closed <dialog> must keep the UA display:none */
    .modal[open] {
      display: flex;
      animation: ds-modal-in var(--ds-motion-base, 200ms)
        var(--ds-motion-easing, cubic-bezier(0.4, 0, 0.2, 1));
    }
    /* the signature: the three accents of the logo, 6 px high */
    .modal::before {
      content: "";
      flex: none;
      height: 6px;
      background: var(
        --ds-stripe-signature,
        linear-gradient(
          90deg,
          var(--ds-color-accent-1, #b5652b) 0 33.333%,
          var(--ds-color-accent-2, #d9a441) 33.333% 66.667%,
          var(--ds-color-accent-3, #5e6b3a) 66.667% 100%
        )
      );
    }
    .modal::backdrop {
      background: var(--ds-modal--scrim, var(--ds-color-scrim, rgb(23 24 28 / 0.45)));
    }
    @keyframes ds-modal-in {
      from {
        opacity: 0;
        transform: translateY(8px);
      }
    }
    @media (prefers-reduced-motion: reduce) {
      .modal[open] {
        animation: none;
      }
    }

    .modal__header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--ds-space-2, 0.5rem);
      padding: calc(var(--ds-space-4, 1rem) + var(--ds-space-1, 0.25rem)) var(--ds-space-3, 0.75rem)
        0 var(--ds-space-6, 1.5rem);
    }
    .modal__header h2 {
      margin: 0;
      font-family: var(--ds-type-heading-3-family, "Space Grotesk", system-ui, sans-serif);
      font-size: var(--ds-type-heading-3-size, 1.625rem);
      line-height: var(--ds-type-heading-3-line-height, 1.2);
      font-weight: var(--ds-type-heading-3-weight, 500);
      letter-spacing: var(--ds-type-heading-3-tracking, 0);
    }
    .modal__close {
      flex: none;
      margin-inline-start: auto;
      --ds-button--color: var(--ds-color-text-primary, #17181c);
    }
    .modal__content {
      padding: var(--ds-space-3, 0.75rem) var(--ds-space-6, 1.5rem) 0;
      font-size: var(--ds-type-body-size, 1rem);
      line-height: var(--ds-type-body-line-height, 1.5);
      font-weight: var(--ds-type-body-weight, 400);
      letter-spacing: var(--ds-type-body-tracking, 0);
      color: var(--ds-color-text-secondary, #3b3a38);
    }
    .modal__subtitle {
      margin: 0 0 var(--ds-space-2, 0.5rem);
      font-weight: 500;
      color: var(--ds-color-text-primary, #17181c);
    }
    .modal__footer {
      display: flex;
      justify-content: flex-end;
      padding: var(--ds-space-6, 1.5rem);
    }
    ::slotted([slot="footer"]) {
      display: flex;
      flex-wrap: wrap;
      justify-content: flex-end;
      width: 100%;
      gap: var(--ds-space-3, 0.75rem);
    }
  `,
];
