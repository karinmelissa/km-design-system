export type TooltipPlacement = "top" | "bottom" | "start" | "end";

export const TooltipT = {
  /** The help text; never essential information, no actions or links. */
  text: {
    type: String,
    reflect: true,
    value: (): string => "",
  },
  /** Side of the trigger where the bubble shows (start/end follow the writing direction). */
  placement: {
    type: String,
    reflect: true,
    value: (): TooltipPlacement => "top",
  },
  /** Milliseconds of hover or focus before it shows. */
  delay: {
    type: Number,
    value: (): number => 300,
  },
  /** Whether the bubble is showing. Set by the component; read it, do not set it. */
  open: {
    type: Boolean,
    reflect: true,
    value: (): boolean => false,
  },
};
