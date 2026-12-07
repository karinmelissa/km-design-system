import { html } from "@karinmelissa/config/html";
import { fixture } from "@karinmelissa/config/test-dom";
import { describe, test, expect, vi } from "vitest";
import { Loader } from "../index";

const q = (el: any, selector: string) => el.shadowRoot.querySelector(selector) as HTMLElement;

describe("ds-loader", () => {
  test("props por defecto", async () => {
    const el: any = fixture(html`<${Loader}></${Loader}>`);
    await el.mounted;
    expect(el.variant).toBe("bar");
    expect(el.label).toBe("Cargando");
    expect(el.value).toBe(0);
    expect(el.max).toBe(100);
    expect(el.delay).toBe(300);
  });

  test("espera delay antes de mostrarse; la región status existe desde el inicio", async () => {
    vi.useFakeTimers();
    try {
      const el: any = fixture(html`<${Loader}></${Loader}>`);
      await el.mounted;
      expect(q(el, '[role="status"]')).not.toBeNull();
      expect(q(el, ".ds-loader-segments")).toBeNull();
      // let the effect that starts the delay run (it is scheduled after the render)
      await vi.advanceTimersByTimeAsync(0);
      await vi.advanceTimersByTimeAsync(299);
      await el.updated;
      expect(q(el, ".ds-loader-segments")).toBeNull();
      await vi.advanceTimersByTimeAsync(1);
      await el.updated;
      expect(q(el, ".ds-loader-segments")).not.toBeNull();
      expect(q(el, ".ds-loader-label").textContent).toBe("Cargando");
    } finally {
      vi.useRealTimers();
    }
  });

  test("delay 0 se muestra en el primer render", async () => {
    const el: any = fixture(html`<${Loader} delay=${0}></${Loader}>`);
    await el.mounted;
    expect(q(el, ".ds-loader-segments")).not.toBeNull();
  });

  test("refleja variant y cambia de marcado", async () => {
    const el: any = fixture(html`<${Loader} delay=${0} variant="composition"></${Loader}>`);
    await el.mounted;
    await el.updated;
    expect(el.getAttribute("variant")).toBe("composition");
    expect(el.shadowRoot.querySelectorAll(".ds-loader-piece").length).toBe(4);
    el.variant = "console";
    await el.updated;
    expect(q(el, ".ds-loader-console").textContent).toContain("Cargando");
    expect(q(el, '[role="status"]')).not.toBeNull();
  });

  test("label nombra la región", async () => {
    const el: any = fixture(html`<${Loader} delay=${0} label="Cargando proyectos"></${Loader}>`);
    await el.mounted;
    expect(q(el, '[role="status"]').textContent).toBe("Cargando proyectos");
  });

  test("progress: progressbar con sus valores y el porcentaje", async () => {
    const el: any = fixture(
      html`<${Loader} delay=${0} variant="progress" value=${62} label="Subiendo"></${Loader}>`,
    );
    await el.mounted;
    const bar = q(el, '[role="progressbar"]');
    expect(bar.getAttribute("aria-valuenow")).toBe("62");
    expect(bar.getAttribute("aria-valuemin")).toBe("0");
    expect(bar.getAttribute("aria-valuemax")).toBe("100");
    expect(bar.getAttribute("aria-label")).toBe("Subiendo");
    expect(q(el, ".ds-loader-percent").textContent).toBe("62%");
    el.value = 250;
    await el.updated;
    expect(bar.getAttribute("aria-valuenow")).toBe("100");
    el.max = 0;
    el.value = 50;
    await el.updated;
    expect(q(el, ".ds-loader-percent").textContent).toBe("50%");
  });

  test("cargar el módulo dos veces no lanza error", async () => {
    // a new URL makes the browser run index.tsx again, with ds-loader already defined
    const again = "../index.tsx?twice";
    await expect(import(/* @vite-ignore */ again)).resolves.toBeDefined();
    expect(customElements.get("ds-loader")).toBe(Loader);
  });
});
