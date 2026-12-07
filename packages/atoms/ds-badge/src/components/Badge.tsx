import { c } from "atomico";
import { BadgeT } from "./Badge.type";
import { badgeStyle } from "../css/badge.style";

/**
 * Short label for a category or a state (KM: mono, uppercase, one or two words, no icons).
 * Not interactive: for a pressable label use ds-chip. The uppercase is visual only, so the
 * slotted text keeps its case for screen readers and translation.
 *
 * @slot - The text of the badge
 * @cssprop --ds-badge--background - Fill (default: transparent; the CTA or -subtle role per variant)
 * @cssprop --ds-badge--color - Text (default: --ds-color-text-primary; the on-CTA or state role per variant)
 * @cssprop --ds-badge--border-color - Border (default: --ds-color-border for neutral, transparent otherwise)
 * @cssprop --ds-badge--radius - Corner radius (default: --ds-radius-badge)
 */
function BadgeView() {
  return (
    <host shadowDom>
      <span className="ds-badge" part="base">
        <slot></slot>
      </span>
    </host>
  );
}

export const Badge = c(BadgeView, { props: BadgeT, styles: [badgeStyle] });
