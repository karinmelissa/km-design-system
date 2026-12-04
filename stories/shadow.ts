// Helpers for play functions. Every ds-* element renders into a shadow root, and
// the `canvas` queries of Testing Library do not cross shadow boundaries, so play
// functions find the host element in `canvasElement` and query its shadow root.

type AtomicoElement = HTMLElement & { mounted?: Promise<void>; updated?: Promise<void> };

/** Waits until the element has rendered and returns the host and its shadow root. */
export async function shadowOf(canvasElement: HTMLElement, tag: string) {
  const host = canvasElement.querySelector<AtomicoElement>(tag);
  if (!host) throw new globalThis.Error(`<${tag}> is not in the story`);
  await host.mounted;
  await host.updated;
  if (!host.shadowRoot) throw new globalThis.Error(`<${tag}> has no shadow root`);
  return { host, root: host.shadowRoot };
}

/** querySelector inside a shadow root that fails loudly when nothing matches. */
export function part<T extends Element = HTMLElement>(root: ShadowRoot, selector: string): T {
  const el = root.querySelector<T>(selector);
  if (!el) throw new globalThis.Error(`"${selector}" not found in the shadow root`);
  return el;
}
