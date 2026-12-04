import { c, useRef, useEvent, useProp, useEffect, type InferProps } from "atomico";
import { AlertT } from "./Alert.type";
import { alertStyle, customProperties } from "../css/alert.style";

/**
 * Inline alert (success, error, info, warning) with optional close button and
 * action buttons. Closing dispatches `ds-close` (and the deprecated `CloseAlert`).
 */
function AlertView({ type, title, closeButton }: InferProps<typeof AlertT>) {
  const [open, setOpen] = useProp<boolean>("show");

  const refSlotButton = useRef<HTMLSlotElement>();

  const dispatchClose = useEvent("ds-close", { bubbles: true, composed: true });
  /** @deprecated 1.x name, dispatched until 3.0 */
  const dispatchLegacyClose = useEvent("CloseAlert", { bubbles: true, composed: true });

  const Icon_alert = {
    success: () => (
      <svg
        width="24"
        height="24"
        viewBox="0 0 25 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M12.1416 2C6.6216 2 2.1416 6.48 2.1416 12C2.1416 17.52 6.6216 22 12.1416 22C17.6616 22 22.1416 17.52 22.1416 12C22.1416 6.48 17.6616 2 12.1416 2ZM12.1416 20C7.7316 20 4.1416 16.41 4.1416 12C4.1416 7.59 7.7316 4 12.1416 4C16.5516 4 20.1416 7.59 20.1416 12C20.1416 16.41 16.5516 20 12.1416 20ZM16.7316 7.58L10.1416 14.17L7.5516 11.59L6.1416 13L10.1416 17L18.1416 9L16.7316 7.58Z"
          fill="#3C763D"
        />
      </svg>
    ),
    error: () => (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M11 7H13V9H11V7ZM11 11H13V17H11V11ZM12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM12 20C7.59 20 4 16.41 4 12C4 7.59 7.59 4 12 4C16.41 4 20 7.59 20 12C20 16.41 16.41 20 12 20Z"
          fill="#E60D2E"
        />
      </svg>
    ),
    warning: () => (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M12 5.99L19.53 19H4.47L12 5.99ZM12 2L1 21H23L12 2ZM13 16H11V18H13V16ZM13 10H11V14H13V10Z"
          fill="#8A6D3B"
        />
      </svg>
    ),
    info: () => (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M11 15H13V17H11V15ZM11 7H13V13H11V7ZM11.99 2C6.47 2 2 6.48 2 12C2 17.52 6.47 22 11.99 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 11.99 2ZM12 20C7.58 20 4 16.42 4 12C4 7.58 7.58 4 12 4C16.42 4 20 7.58 20 12C20 16.42 16.42 20 12 20Z"
          fill="#31708F"
        />
      </svg>
    ),
  };

  const handleCloseAlert = (e: Event) => {
    e.preventDefault();
    dispatchClose();
    dispatchLegacyClose();
    setOpen(false);
  }

  // Tint the action buttons placed in the "content-button" slot with the alert
  // type. Works for any number of buttons and for buttons without a variant.
  // (The slot is not rendered while the alert is hidden, so it is read on demand.)
  const tintButtons = () => {
    const [container] = refSlotButton.current?.assignedElements() ?? [];
    if (!container || !type) return;
    for (const button of Array.from(container.children)) {
      if (button.getAttribute("variant") !== "ghost") button.setAttribute("state", type);
    }
  };
  useEffect(tintButtons, [type, open]);

  const isUrgent = type === "error" || type === "warning";


  return (
    <host shadowDom>
      <style>{customProperties(type)}</style>
      {open ? <div
        className="alert-wrapper"
        role={isUrgent ? "alert" : "status"}
        aria-live={isUrgent ? "assertive" : "polite"}
      >
        <div className="header">
          <div className="title-wrapper">
            <div className="title-icon" aria-hidden="true">{Icon_alert[type]?.()}</div>
            <p className="title">{title}</p>
          </div>
          {closeButton ? <button type="button" className="close-icon" aria-label="Cerrar alerta" onclick={handleCloseAlert}>
            <svg
              aria-hidden="true"
              width="24"
              height="24"
              viewBox="0 0 25 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M19.1416 6.41L17.7316 5L12.1416 10.59L6.5516 5L5.1416 6.41L10.7316 12L5.1416 17.59L6.5516 19L12.1416 13.41L17.7316 19L19.1416 17.59L13.5516 12L19.1416 6.41Z"
                fill="#49494D"
              />
            </svg>
          </button>
          : ''}
        </div>
        <div  className="content">
         <slot name="content"></slot>
          <slot name="content-button" ref={refSlotButton} onslotchange={tintButtons}></slot>
        </div>
      </div> : ''}
    </host>
  );
}

export const Alert = c(AlertView, { props: AlertT, styles: [alertStyle] });
