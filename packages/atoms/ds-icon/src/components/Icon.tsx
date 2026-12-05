import { c, type InferProps } from "atomico";
import { IconT } from "./Icon.type";
import { icons } from "./icons";
import { iconStyle } from "../css/icon.style";

/**
 * A line icon of the design system set, stroked with `currentColor`: it takes the text
 * colour of its context, or `--ds-icon--color` when set, and the stroke of the active
 * KM style (`--ds-icon-stroke`, `--ds-icon-cap`, `--ds-icon-join`), the same at every
 * size. Decorative unless it has a `label`.
 *
 * @cssprop --ds-icon--color - Stroke colour (default: currentColor)
 * @cssprop --ds-icon--stroke-width - Stroke width in px (default: the style's --ds-icon-stroke)
 */
function IconView({ name, size, label }: InferProps<typeof IconT>) {
  const icon = name ? icons[name] : undefined;
  const px = size && size > 0 ? size : 24;
  return (
    <host shadowDom>
      {icon && (
        <svg
          part="svg"
          xmlns="http://www.w3.org/2000/svg"
          width={px}
          height={px}
          viewBox={icon.viewBox}
          fill="none"
          stroke="currentColor"
          focusable="false"
          role={label ? "img" : undefined}
          aria-label={label || undefined}
          aria-hidden={label ? undefined : "true"}
        >
          <path d={icon.d} />
        </svg>
      )}
    </host>
  );
}

export const Icon = c(IconView, {
  props: IconT,
  styles: [iconStyle],
});
