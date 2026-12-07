import { c, useEvent, useProp, type InferProps } from "atomico";
import { ALERT_TYPES, AlertT, type AlertType } from "./Alert.type";
import { alertStyle } from "../css/alert.style";

/**
 * Inline alert (success, error, info, warning) in KM's style: the state's subtle
 * background, a border, title and text in the state colour and a line icon whose shape
 * says the state (circle, circle with check, triangle, square). Optional close button
 * (44 px) and action buttons. Closing dispatches `ds-close`.
 *
 * @cssprop --ds-alert--background - Background (default: --ds-color-<type>-subtle)
 * @cssprop --ds-alert--color - Border, icon, title and text (default: --ds-color-<type>)
 * @cssprop --ds-alert--border-width - Border width (default: --ds-border-width)
 * @cssprop --ds-alert--radius - Corner radius (default: --ds-radius-container)
 */
function AlertView({ type: typeProp, title, closeButton, closeLabel }: InferProps<typeof AlertT>) {
  // an unknown type would leave the alert without colours or icon: fall back to info
  const type: AlertType = ALERT_TYPES.includes(typeProp as AlertType)
    ? (typeProp as AlertType)
    : "info";
  const [open, setOpen] = useProp<boolean>("open");
  const dispatchClose = useEvent("ds-close", { bubbles: true, composed: true });

  const handleCloseAlert = (e: Event) => {
    e.preventDefault();
    dispatchClose();
    setOpen(false);
  };

  const isUrgent = type === "error" || type === "warning";

  return (
    <host shadowDom>
      {open ? (
        <div
          className={`alert-wrapper type-${type}`}
          role={isUrgent ? "alert" : "status"}
          aria-live={isUrgent ? "assertive" : "polite"}
        >
          <div className="title-icon" aria-hidden="true">
            <ds-icon name={type} size={20}></ds-icon>
          </div>
          <div className="body">
            {title && <p className="title">{title}</p>}
            <div className="content">
              <slot name="content"></slot>
              <slot name="content-button"></slot>
            </div>
          </div>
          {closeButton ? (
            <button
              type="button"
              className="close-icon"
              aria-label={closeLabel || AlertT.closeLabel.value()}
              onclick={handleCloseAlert}
            >
              <ds-icon name="close" size={20}></ds-icon>
            </button>
          ) : (
            ""
          )}
        </div>
      ) : (
        ""
      )}
    </host>
  );
}

export const Alert = c(AlertView, { props: AlertT, styles: [alertStyle] });
