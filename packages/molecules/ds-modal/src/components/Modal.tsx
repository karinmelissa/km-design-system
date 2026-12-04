import { c, css, callback, useRef, useEffect, useProp, useEvent, type InferProps } from 'atomico';
import '@karinmelissa/ds-button';

/**
 * Modal dialog built on the native <dialog> element: `showModal()` provides the
 * backdrop, focus containment, Escape to close and the inert page behind it.
 * Closing (close button or Escape) sets `open` to false, dispatches `ds-close`
 * (and the deprecated `CloseModal`) and calls the optional `onClose` callback.
 */
const ModalProps = {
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
    onClose: callback<() => void>(),
};

function ModalView({ title, subtitle, onClose, open }: InferProps<typeof ModalProps>) {
    const dialogRef = useRef<HTMLDialogElement>();
    const [, setOpen] = useProp<boolean>('open');
    const dispatchClose = useEvent('ds-close', { bubbles: true, composed: true });
    /** @deprecated 1.x name, dispatched until 3.0 */
    const dispatchLegacyClose = useEvent('CloseModal', { bubbles: true, composed: true });

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;
        if (open && !dialog.open) dialog.showModal();
        else if (!open && dialog.open) dialog.close();
    }, [open]);

    const close = () => {
        setOpen(false);
        dispatchClose();
        dispatchLegacyClose();
        if (typeof onClose === 'function') onClose();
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
                aria-labelledby="modal-title"
                aria-describedby={subtitle ? 'modal-subtitle' : undefined}
                oncancel={handleCancel}
            >
                <div className="modal__header">
                    <h2 id="modal-title">{title}</h2>
                    <ds-button
                        variant="tertiary"
                        class="modal__close"
                        aria-label="Cerrar"
                        onclick={close}
                        icon
                    >
                    <ds-icon slot="end" name="close" size={16}></ds-icon>
                    </ds-button>
                </div>
                <div className="modal__content">
                    {subtitle && <p id="modal-subtitle" className="modal__subtitle">{subtitle}</p>}
                    <slot></slot>
                </div>
                <div className="modal__footer">
                    <slot name="footer"></slot>
                </div>
            </dialog>
        </host>
    );
}


const ModalStyles = [
    css`
        .modal {
            padding:20px;
            min-width: 260px;
            max-width: 600px;
            margin: auto;
            background: var(--ds-color-surface-raised, #FFFFFF);
            border-radius: 12px;
            border: 1px solid var(--ds-color-border, #D9D6D0);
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

            h2{
                font-weight: 700;
                font-size: 24px;
                margin: 0;
            }
        }
        .modal__subtitle{ 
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
            height:80px;
            border-top: 1px solid var(--ds-color-border, #D9D6D0);
            text-align: right;
            display: flex;
            flex-direction: row;
            align-items: end;
        }
            
        ::slotted([slot="footer"]){
            display: flex;
            justify-content: flex-end;
            width: 100%;
            gap:8px;
        }
    `
];

export const Modal = c(ModalView, { props: ModalProps, styles: ModalStyles });