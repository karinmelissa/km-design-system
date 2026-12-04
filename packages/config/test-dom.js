// Replacement for `fixture` from `atomico/test-dom`: in Atomico 2.2.0 it wraps the
// vnode with `h("host", null, vnode)`, and that `h` drops positional children, so
// nothing renders. Same contract: one container per test, reused between calls of
// the same test (so a second fixture() updates the first render), removed after it.
import { render, h } from "atomico";
import { beforeEach, afterEach } from "vitest";

let container = null;
let id = 0;

beforeEach(() => {
  container = document.createElement("div");
  container.id = `fixture-${++id}`;
  document.body.appendChild(container);
});

afterEach(() => {
  container?.remove();
  container = null;
});

/**
 * Renders a vnode (from `html` or JSX) into the test container and returns the
 * rendered element (or the elements, for an array).
 */
export function fixture(vnode) {
  if (!container) throw new Error("fixture() must run inside a test");
  render(h("host", { children: vnode }), container, "fixture");
  const elements = [...container.children];
  return Array.isArray(vnode) ? elements : elements[0];
}
