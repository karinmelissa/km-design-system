// Atomico 1 exported `html` (htm bound to `h`); Atomico 2 does not. Atomico 2.2.0's
// `h(type, props, ...children)` also drops positional children (it only reads
// `props.children`, which is what the JSX runtime passes), so this `h` moves them
// into props before calling Atomico's.
import htm from "htm";
import { h as atomicoH } from "atomico";

export const h = (type, props, ...children) =>
  atomicoH(
    type,
    children.length
      ? { ...props, children: children.length === 1 ? children[0] : children }
      : props,
  );

export const html = htm.bind(h);
