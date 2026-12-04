// Default args of a story from an Atomico component's props: the value each prop takes
// when it is not set. Storybook builds the controls (argTypes) from the package's
// custom-elements.json; `argTypes` here only refines them (select options, descriptions).
// Replaces `define()` of @atomico/storybook, which was written for Atomico 1.

type PropSchema = { type?: unknown; value?: unknown } | (new (...args: never[]) => unknown);
type AtomicoElement = { props: Record<string, PropSchema> };

export function define<A extends Record<string, unknown>>(
  component: AtomicoElement,
  { argTypes = {} as A }: { argTypes?: A } = {},
) {
  const args: Record<string, unknown> = {};
  for (const [prop, schema] of Object.entries(component.props)) {
    const { type, value } = typeof schema === "object" && schema ? schema : { type: schema };
    const initial = typeof value === "function" && type !== Function ? value() : value;
    if (initial !== undefined) args[prop] = initial;
    else if (type === Boolean) args[prop] = false;
  }
  return { args, argTypes };
}
