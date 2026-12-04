// Renders the Atomico vnode a story returns (html`` from @karinmelissa/config/html).
// Replaces the decorator of @atomico/storybook 2.6, written for Atomico 1: it declares
// its props as `wrapper.props = …` (ignored by Atomico 2) and mounts the story with
// `h("host", props, result)`, whose positional child Atomico 2.2.0's `h` drops.
import { h, render } from "atomico";
import { addons, useEffect } from "storybook/preview-api";
import { SNIPPET_RENDERED } from "storybook/internal/docs-tools";

export const withAtomico = (Story, context) => {
  const container = document.createElement("div");
  container.style.display = "contents";
  render(h("host", { children: Story() }), container, "story");

  // "Show code" in the docs shows the rendered HTML of the story
  useEffect(() => {
    requestAnimationFrame(() => {
      addons.getChannel().emit(SNIPPET_RENDERED, {
        id: context.id,
        args: context.unmappedArgs,
        source: container.innerHTML,
        format: "html",
      });
    });
  });

  return container;
};
