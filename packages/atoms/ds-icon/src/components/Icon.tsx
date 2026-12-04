import { c, type InferProps } from "atomico";
import { IconT } from "./Icon.type";
import { icons } from "./icons";
import { iconStyle } from "../css/icon.style";

/**
 * An icon of the design system set, painted with `currentColor`: it takes the text
 * colour of its context, or `--ds-icon--color` when set. Decorative unless it has a
 * `label`.
 *
 * @cssprop --ds-icon--color - Icon colour (default: currentColor)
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
          fill="currentColor"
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
