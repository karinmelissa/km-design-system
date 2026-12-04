import { css } from "atomico";

export const ModalStyles = [
  css`
    .modal {
      padding: 20px;
      min-width: 260px;
      max-width: 600px;
      margin: auto;
      background: var(--ds-color-surface-raised, #ffffff);
      border-radius: 12px;
      border: 1px solid var(--ds-color-border, #d9d6d0);
      flex-direction: column;
      font-family: var(--ds-globals-font-family-primary, inherit);
      color: var(--ds-color-text-primary, #292826);
    }
    /* only when open: a closed <dialog> must keep the UA display:none */
    .modal[open] {
      display: flex;
    }
    .modal::backdrop {
      background: var(--ds-color-scrim, rgb(41 40 38 / 0.5));
    }
    .modal__header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      position: relative;

      h2 {
        font-weight: 700;
        font-size: 24px;
        margin: 0;
      }
    }
    .modal__subtitle {
      font-weight: 700;
      font-size: 16px;
      line-height: 24px;
    }
    .modal__close {
      background: none;
      border: none;
      font-size: 1.5rem;
      line-height: 1;
      cursor: pointer;
      margin-left: 1rem;
    }
    .modal__content {
      margin-bottom: 16px;
    }
    .modal__footer {
      height: 80px;
      border-top: 1px solid var(--ds-color-border, #d9d6d0);
      text-align: right;
      display: flex;
      flex-direction: row;
      align-items: end;
    }

    ::slotted([slot="footer"]) {
      display: flex;
      justify-content: flex-end;
      width: 100%;
      gap: 8px;
    }
  `,
];
