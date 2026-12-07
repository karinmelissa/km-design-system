import { c, useEffect, useHost, useProp, useRef, useState, type InferProps } from "atomico";
import { TooltipT } from "./Tooltip.type";
import { tooltipStyle } from "../css/tooltip.style";

/**
 * Short help for its trigger (the default slot, one focusable element), shown on hover and
 * focus after `delay` ms (KM: 300 ms). WCAG 1.4.13: Escape dismisses it, it stays while the
 * pointer is over the bubble, and it hides on blur or when the pointer leaves.
 *
 * The bubble lives in the shadow root, where an `aria-describedby` from the trigger cannot
 * reach, so the tooltip sets `aria-description` on the trigger instead and hides the bubble
 * from assistive technology (the text is read once).
 *
 * The trigger must be the element that takes focus (a native button or link): a component
 * whose focus lands inside its own shadow root, such as ds-button, does not pass the
 * description on to it yet.
 *
 * @slot - The trigger: one focusable element
 * @cssprop --ds-tooltip--background - Bubble and arrow (default: --ds-color-surface-inverse)
 * @cssprop --ds-tooltip--color - Text (default: --ds-color-text-inverse)
 * @cssprop --ds-tooltip--radius - Corner radius (default: --ds-radius-badge)
 * @cssprop --ds-tooltip--max-width - Longest line before the text wraps (default: 240px)
 */
function TooltipView({ text, delay, open }: InferProps<typeof TooltipT>) {
  const host = useHost();
  const [, setOpen] = useProp<boolean>("open");
  const [trigger, setTrigger] = useState<Element | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>();

  const cancel = () => clearTimeout(timer.current);
  const show = () => {
    cancel();
    if (!text || open) return;
    timer.current = setTimeout(() => setOpen(true), Math.max(Number(delay) || 0, 0));
  };
  const hide = () => {
    cancel();
    if (open) setOpen(false);
  };

  // the trigger is described by the text (cross-root aria-describedby is not possible)
  useEffect(() => {
    if (!trigger) return;
    if (text) trigger.setAttribute("aria-description", text);
    else trigger.removeAttribute("aria-description");
    return () => trigger.removeAttribute("aria-description");
  }, [trigger, text]);

  // Escape dismisses it while it is open
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") hide();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => cancel, []);

  const onFocusOut = (e: FocusEvent) => {
    const next = e.relatedTarget as Node | null;
    if (!next || !(host.current as HTMLElement).contains(next)) hide();
  };

  return (
    <host
      shadowDom
      onpointerenter={show}
      onpointerleave={hide}
      onfocusin={show}
      onfocusout={onFocusOut}
    >
      <slot
        onslotchange={(e: Event) =>
          setTrigger((e.target as HTMLSlotElement).assignedElements()[0] ?? null)
        }
      ></slot>
      <span className="ds-tooltip-bubble" part="bubble" role="tooltip" aria-hidden="true">
        {text}
      </span>
    </host>
  );
}

export const Tooltip = c(TooltipView, { props: TooltipT, styles: [tooltipStyle] });
