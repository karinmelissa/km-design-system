import { c, css, useRef, useEffect, useProp, useEvent, Props } from 'atomico';
import '@karinmelissa/ds-button';

/**
 * Modal dialog built on the native <dialog> element: `showModal()` provides the
 * backdrop, focus containment, Escape to close and the inert page behind it.
 * Closing (close button or Escape) sets `open` to false, dispatches `CloseModal`
 * and calls the optional `onClose` callback.
 */
function ModalComponent({ title, subtitle, onClose, open }: Props<typeof ModalComponent.props>) {
    const dialogRef = useRef<HTMLDialogElement>();
    const [, setOpen] = useProp<boolean>('open');
    const dispatchClose = useEvent('CloseModal', { bubbles: true, composed: true });

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;
        if (open && !dialog.open) {
            // jsdom and very old browsers lack showModal(): fall back to the attribute
            if (typeof dialog.showModal === 'function') dialog.showModal();
            else dialog.setAttribute('open', '');
        } else if (!open && dialog.open) {
            if (typeof dialog.close === 'function') dialog.close();
            else dialog.removeAttribute('open');
        }
    }, [open]);

    const close = () => {
        setOpen(false);
        dispatchClose();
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
                    <svg slot="end" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 1024 1024"><path d="M764.288 214.592 512 466.88 259.712 214.592a31.936 31.936 0 0 0-45.12 45.12L466.752 512 214.528 764.224a31.936 31.936 0 1 0 45.12 45.184L512 557.184l252.288 252.288a31.936 31.936 0 0 0 45.12-45.12L557.12 512.064l252.288-252.352a31.936 31.936 0 1 0-45.12-45.184z"/></svg>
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

ModalComponent.props = {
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
        value: false,
    },
    onClose: Function,
};

ModalComponent.styles = [
    css`
        .modal {
            padding:20px;
            min-width: 260px;
            max-width: 600px;
            margin: auto;
            background: var(--ds-globals-color-neutrals-0);
            border-radius: 12px;
            border: 1px solid var(--ds-globals-color-neutrals-30);
            flex-direction: column;
            font-family: var(--ds-globals-font-family-primary, inherit);
            color: inherit;
        }
        /* only when open: a closed <dialog> must keep the UA display:none */
        .modal[open] {
            display: flex;
        }
        .modal::backdrop {
            background: rgb(0 0 0 / 0.45);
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
            border-top: 1px solid #eee;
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

export const Modal = c(ModalComponent);