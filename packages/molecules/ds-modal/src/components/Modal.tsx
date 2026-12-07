import { c, useRef, useEffect, useProp, useEvent, type InferProps } from "atomico";
import "@karinmelissa/ds-button";
import { ModalT } from "./Modal.type";
import { ModalStyles } from "../css/modal.style";

/**
 * Modal dialog built on the native <dialog> element: `showModal()` provides the
 * backdrop, focus containment, Escape to close and the inert page behind it.
 * Closing (close button or Escape) sets `open` to false, dispatches `ds-close`
 * and calls the optional `onClose` callback.
 *
 * KM look: surface-raised panel with a border line, the 6 px signature stripe on top,
 * title in heading-3, at most 520 px wide, entrance with --ds-motion-base (none under
 * prefers-reduced-motion).
 *
 * @cssprop --ds-modal--background - Panel background (surface-raised)
 * @cssprop --ds-modal--border-color - Panel border colour (border)
 * @cssprop --ds-modal--border-width - Panel border width (--ds-border-width)
 * @cssprop --ds-modal--radius - Panel corner radius (--ds-radius-container)
 * @cssprop --ds-modal--max-width - Largest panel width (520px)
 * @cssprop --ds-modal--scrim - Backdrop colour (scrim)
 */
function ModalView({ title, subtitle, onClose, open, closeLabel }: InferProps<typeof ModalT>) {
  const dialogRef = useRef<HTMLDialogElement>();
  const [, setOpen] = useProp<boolean>("open");
  const dispatchClose = useEvent("ds-close", { bubbles: true, composed: true });

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    else if (!open && dialog.open) dialog.close();
  }, [open]);

  const close = () => {
    setOpen(false);
    dispatchClose();
    if (typeof onClose === "function") onClose();
  };

  const handleCancel = (e: Event) => {
    // Escape: keep the `open` prop in sync instead of letting the browser close it alone
    e.preventDefault();
    close();
  };

  return (
    <host shadowDom>
      <dialog
        ref={dialogRef}
        className="modal"
        aria-labelledby={title ? "modal-title" : undefined}
        aria-describedby={subtitle ? "modal-subtitle" : undefined}
        oncancel={handleCancel}
      >
        <div className="modal__header">
          <h2 id="modal-title">{title}</h2>
          <ds-button
            variant="tertiary"
            class="modal__close"
            aria-label={closeLabel || ModalT.closeLabel.value()}
            onclick={close}
            icon
          >
            <ds-icon slot="end" name="close" size={20}></ds-icon>
          </ds-button>
        </div>
        <div className="modal__content">
          {subtitle && (
            <p id="modal-subtitle" className="modal__subtitle">
              {subtitle}
            </p>
          )}
          <slot></slot>
        </div>
        <div className="modal__footer">
          <slot name="footer"></slot>
        </div>
      </dialog>
    </host>
  );
}

export const Modal = c(ModalView, { props: ModalT, styles: ModalStyles });
