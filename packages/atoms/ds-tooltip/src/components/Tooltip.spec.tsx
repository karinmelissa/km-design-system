import { html } from "@karinmelissa/config/html";
import { fixture } from "@karinmelissa/config/test-dom";
import { describe, test, expect, vi, afterEach } from "vitest";
import { Tooltip } from "../index";

async function tooltip(attrs: Record<string, unknown> = {}) {
  const el: any = fixture(
    html`<${Tooltip} text="Abre GitHub" ...${attrs}><button>GitHub</button></${Tooltip}>`,
  );
  await el.mounted;
  // slotchange and the effect that describes the trigger
  await new Promise((r) => setTimeout(r));
  await el.updated;
  return { el, button: el.querySelector("button") as HTMLButtonElement };
}

const bubble = (el: any) => el.shadowRoot.querySelector('[role="tooltip"]') as HTMLElement;

afterEach(() => vi.useRealTimers());

describe("ds-tooltip", () => {
  test("props por defecto", async () => {
    const el: any = fixture(html`<${Tooltip}><button>x</button></${Tooltip}>`);
    await el.mounted;
    expect(el.text).toBe("");
    expect(el.placement).toBe("top");
    expect(el.delay).toBe(300);
    expect(el.open).toBe(false);
  });

  test("describe el disparador con aria-description y sigue a text", async () => {
    const { el, button } = await tooltip();
    expect(button.getAttribute("aria-description")).toBe("Abre GitHub");
    el.text = "Abre GitHub en otra pestaña";
    await el.updated;
    await new Promise((r) => setTimeout(r));
    expect(button.getAttribute("aria-description")).toBe("Abre GitHub en otra pestaña");
  });

  test("la burbuja es role tooltip, oculta a la tecnología de apoyo", async () => {
    const { el } = await tooltip();
    expect(bubble(el).getAttribute("aria-hidden")).toBe("true");
    expect(bubble(el).textContent).toBe("Abre GitHub");
  });

  test("al quitarlo del documento, el disparador pierde aria-description", async () => {
    const { el, button } = await tooltip();
    el.remove();
    await new Promise((r) => setTimeout(r));
    expect(button.hasAttribute("aria-description")).toBe(false);
  });

  test("el foco lo abre tras delay y Escape lo cierra", async () => {
    const { el, button } = await tooltip();
    vi.useFakeTimers();
    button.dispatchEvent(new FocusEvent("focusin", { bubbles: true }));
    await vi.advanceTimersByTimeAsync(299);
    expect(el.open).toBe(false);
    await vi.advanceTimersByTimeAsync(1);
    await el.updated;
    expect(el.open).toBe(true);
    expect(el.hasAttribute("open")).toBe(true);
    await vi.advanceTimersByTimeAsync(0);
    document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
    await el.updated;
    expect(el.open).toBe(false);
  });

  test("el puntero lo abre; salir antes del retardo cancela", async () => {
    const { el } = await tooltip();
    vi.useFakeTimers();
    el.dispatchEvent(new PointerEvent("pointerenter"));
    await vi.advanceTimersByTimeAsync(100);
    el.dispatchEvent(new PointerEvent("pointerleave"));
    await vi.advanceTimersByTimeAsync(500);
    expect(el.open).toBe(false);
    el.dispatchEvent(new PointerEvent("pointerenter"));
    await vi.advanceTimersByTimeAsync(300);
    await el.updated;
    expect(el.open).toBe(true);
    el.dispatchEvent(new PointerEvent("pointerleave"));
    await el.updated;
    expect(el.open).toBe(false);
  });

  test("perder el foco lo cierra", async () => {
    const { el, button } = await tooltip({ delay: 0 });
    vi.useFakeTimers();
    button.dispatchEvent(new FocusEvent("focusin", { bubbles: true }));
    await vi.advanceTimersByTimeAsync(0);
    await el.updated;
    expect(el.open).toBe(true);
    button.dispatchEvent(new FocusEvent("focusout", { bubbles: true, relatedTarget: null }));
    await el.updated;
    expect(el.open).toBe(false);
  });

  test("sin text no se abre", async () => {
    const { el } = await tooltip({ text: "" });
    vi.useFakeTimers();
    el.dispatchEvent(new PointerEvent("pointerenter"));
    await vi.advanceTimersByTimeAsync(1000);
    expect(el.open).toBe(false);
  });

  test("refleja placement", async () => {
    const { el } = await tooltip({ placement: "bottom" });
    expect(el.getAttribute("placement")).toBe("bottom");
  });

  test("cargar el módulo dos veces no lanza error", async () => {
    // a new URL makes the browser run index.tsx again, with ds-tooltip already defined
    const again = "../index.tsx?twice";
    await expect(import(/* @vite-ignore */ again)).resolves.toBeDefined();
    expect(customElements.get("ds-tooltip")).toBe(Tooltip);
  });
});
