import { type } from "atomico";
import type { IconName } from "./icons";

export const IconT = {
  /** Icon of the set: KM's line icons (see `iconNames`), e.g. close, check, chevron-down, info, success, warning, error. */
  name: {
    type: type<IconName>(String),
    reflect: true,
  },
  /** Width and height in pixels. */
  size: {
    type: Number,
    reflect: true,
    value: (): number => 24,
  },
  /** Accessible name. Empty: the icon is decorative (aria-hidden). */
  label: {
    type: String,
    value: (): string => "",
  },
};
