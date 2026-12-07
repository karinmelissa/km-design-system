export const AvatarT = {
  /** Name of the person: the accessible name, and the source of the initials. */
  name: {
    type: String,
    reflect: true,
    value: (): string => "",
  },
  /** Photo; without it, or when it fails to load, the initials show. */
  src: {
    type: String,
    reflect: true,
    value: (): string => "",
  },
  /** sm 32 px, md 48 px, lg 72 px. */
  size: {
    type: String,
    reflect: true,
    value: (): "sm" | "md" | "lg" => "md",
  },
  status: {
    type: String,
    reflect: true,
    value: (): "" | "available" | "away" => "",
  },
  /** Status text added to the accessible name for `status="available"`. */
  availableLabel: {
    type: String,
    value: (): string => "disponible",
  },
  /** Status text added to the accessible name for `status="away"`. */
  awayLabel: {
    type: String,
    value: (): string => "ausente",
  },
};
