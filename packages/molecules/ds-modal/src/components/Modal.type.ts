import { callback } from "atomico";

export const ModalT = {
  title: {
    type: String,
    reflect: true,
    value: (): string => "Modal Title",
  },
  subtitle: {
    type: String,
    reflect: true,
    value: (): string => "",
  },
  open: {
    type: Boolean,
    reflect: true,
    value: (): boolean => false,
  },
  /** Accessible name of the close button (2.x default: Spanish). */
  closeLabel: {
    type: String,
    value: (): string => "Cerrar",
  },
  onClose: callback<() => void>(),
};
