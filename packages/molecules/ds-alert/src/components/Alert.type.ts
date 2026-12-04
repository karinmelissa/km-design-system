export type AlertType = "error" | "info" | "success" | "warning";
export const ALERT_TYPES: readonly AlertType[] = ["error", "info", "success", "warning"];

export const AlertT = {
  title: {
    type: String,
    reflect: true,
    value: (): string => "",
  },
  show: {
    type: Boolean,
    reflect: true,
    value: (): boolean => true,
  },
  /** An unknown value renders as `info`. */
  type: {
    type: String,
    reflect: true,
    value: (): AlertType => "success",
  },
  closeButton: {
    type: Boolean,
    reflect: true,
    value: (): boolean => false,
  },
  /** Accessible name of the close button (2.x default: Spanish). */
  closeLabel: {
    type: String,
    value: (): string => "Cerrar alerta",
  },
};
