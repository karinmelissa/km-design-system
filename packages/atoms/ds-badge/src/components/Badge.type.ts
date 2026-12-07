export type BadgeVariant =
  "neutral" | "cta-1" | "cta-2" | "cta-3" | "info" | "success" | "warning" | "error";

export const BadgeT = {
  /** neutral (outlined), cta-1…3 (accent fill) or a state (subtle fill, state text). */
  variant: {
    type: String,
    reflect: true,
    value: (): BadgeVariant => "neutral",
  },
};
