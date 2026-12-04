import { c, useRef, useEvent, useProp, useEffect, type InferProps } from "atomico";
import { ALERT_TYPES, AlertT, type AlertType } from "./Alert.type";
import { alertStyle, customProperties } from "../css/alert.style";

/**
 * Inline alert (success, error, info, warning) with optional close button and
 * action buttons. Closing dispatches `ds-close` (and the deprecated `CloseAlert`).
 */
function AlertView({ type: typeProp, title, closeButton, closeLabel }: InferProps<typeof AlertT>) {
  // an unknown type would leave the alert without colours or icon: fall back to info
  const type: AlertType = ALERT_TYPES.includes(typeProp as AlertType)
    ? (typeProp as AlertType)
    : "info";
  const [open, setOpen] = useProp<boolean>("show");

  const refSlotButton = useRef<HTMLSlotElement>();

  const dispatchClose = useEvent("ds-close", { bubbles: true, composed: true });
  /** @deprecated 1.x name, dispatched until 3.0 */
  const dispatchLegacyClose = useEvent("CloseAlert", { bubbles: true, composed: true });

  const handleCloseAlert = (e: Event) => {
    e.preventDefault();
    dispatchClose();
    dispatchLegacyClose();
    setOpen(false);
  };

  // Tint the action buttons placed in the "content-button" slot with the alert
  // type. Works for any number of buttons and for buttons without a variant.
  // (The slot is not rendered while the alert is hidden, so it is read on demand.)
  const tintButtons = () => {
    const [container] = refSlotButton.current?.assignedElements() ?? [];
    if (!container) return;
    for (const button of Array.from(container.children)) {
      if (button.getAttribute("variant") !== "ghost") button.setAttribute("state", type);
    }
  };
  useEffect(tintButtons, [type, open]);

  const isUrgent = type === "error" || type === "warning";

  return (
    <host shadowDom>
      <style>{customProperties(type)}</style>
      {open ? (
        <div
          className="alert-wrapper"
          role={isUrgent ? "alert" : "status"}
          aria-live={isUrgent ? "assertive" : "polite"}
        >
          <div className="header">
            <div className="title-wrapper">
              <div className="title-icon" aria-hidden="true">
                <ds-icon name={type}></ds-icon>
              </div>
              <p className="title">{title}</p>
            </div>
            {closeButton ? (
              <button
                type="button"
                className="close-icon"
                aria-label={closeLabel || "Cerrar alerta"}
                onclick={handleCloseAlert}
              >
                <ds-icon name="close"></ds-icon>
              </button>
            ) : (
              ""
            )}
          </div>
          <div className="content">
            <slot name="content"></slot>
            <slot name="content-button" ref={refSlotButton} onslotchange={tintButtons}></slot>
          </div>
        </div>
      ) : (
        ""
      )}
    </host>
  );
}

export const Alert = c(AlertView, { props: AlertT, styles: [alertStyle] });
