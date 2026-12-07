export type LoaderVariant = "bar" | "composition" | "console" | "progress";

export const LoaderT = {
  /** bar (short waits), composition (full screens), console (technical contexts) or progress (known progress). */
  variant: {
    type: String,
    reflect: true,
    value: (): LoaderVariant => "bar",
  },
  /** What is loading, announced to assistive technology (and shown in `console`). */
  label: {
    type: String,
    value: (): string => "Cargando",
  },
  /** Progress so far, for `variant="progress"`. */
  value: {
    type: Number,
    value: (): number => 0,
  },
  /** Total of `value`, for `variant="progress"`. */
  max: {
    type: Number,
    value: (): number => 100,
  },
  /** Milliseconds before the loader shows (KM: only waits longer than 300 ms). */
  delay: {
    type: Number,
    value: (): number => 300,
  },
};
