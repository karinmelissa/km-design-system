import { describe, it, expect, vi } from "vitest";
import { html } from "@karinmelissa/config/html";
import { fixture } from "@karinmelissa/config/test-dom";
import { Button } from "../index";
import { getToken } from "../css/button.tokens";
import { getStateToken } from "../css/button.state.tokens";

type ButtonElement = InstanceType<typeof Button>;

async function render(template: ReturnType<typeof html>) {
  const el = fixture<ButtonElement>(template);
  await el.mounted;
  await el.updated;
  return { el, inner: el.shadowRoot!.querySelector("button")! };
}

describe("ds-button", () => {
  it("renderiza el contenido del slot", async () => {
    const { el } = await render(html`<${Button}>Click me</${Button}>`);
    expect(el.textContent).toContain("Click me");
  });

  it("refleja la prop 'variant'", async () => {
    const { el } = await render(html`<${Button} variant="secondary">Label</${Button}>`);
    expect(el.getAttribute("variant")).toBe("secondary");
  });

  it("refleja 'disabled' y deshabilita el botón interno", async () => {
    const { el, inner } = await render(html`<${Button} disabled>Label</${Button}>`);
    expect(el.hasAttribute("disabled")).toBe(true);
    expect(inner.disabled).toBe(true);
  });

  it("cambia el tamaño según la prop 'size'", async () => {
    const { el, inner } = await render(html`<${Button} size="lg">Label</${Button}>`);
    expect(el.getAttribute("size")).toBe("lg");
    expect(inner.className).toContain("button-size__lg");
  });

  it("actualiza el botón interno al cambiar una prop", async () => {
    const { el, inner } = await render(html`<${Button}>Label</${Button}>`);
    el.disabled = true;
    await el.updated;
    expect(inner.disabled).toBe(true);
  });

  it("reenvía aria-label al botón interno (botones solo-icono)", async () => {
    const { inner } = await render(html`<${Button} icon aria-label="Cerrar"></${Button}>`);
    expect(inner.getAttribute("aria-label")).toBe("Cerrar");
  });

  it("no agrega aria-label vacío cuando no se define", async () => {
    const { inner } = await render(html`<${Button}>Label</${Button}>`);
    expect(inner.hasAttribute("aria-label")).toBe(false);
  });

  it("marca aria-busy y deshabilita mientras carga", async () => {
    const { inner } = await render(html`<${Button} loading>Label</${Button}>`);
    expect(inner.getAttribute("aria-busy")).toBe("true");
    expect(inner.disabled).toBe(true);
  });

  it("con href renderiza un enlace", async () => {
    const { el } = await render(html`<${Button} href="/docs">Docs</${Button}>`);
    expect(el.shadowRoot!.querySelector("a")?.getAttribute("href")).toBe("/docs");
  });

  it("cargar el módulo dos veces no lanza error (doble registro del custom element)", async () => {
    vi.resetModules();
    await expect(import("../index")).resolves.toBeDefined();
  });
});

describe("ds-button: colores desde los roles semánticos", () => {
  const PRIMITIVE = /--ds-(primary-color|globals-color)-/;

  it("las variantes leen los roles de acción, sin pasos de paleta", () => {
    for (const variant of ["primary", "secondary", "tertiary", "otra"]) {
      const css = getToken(variant);
      expect(css).not.toMatch(PRIMITIVE);
      expect(css).toContain("var(--ds-color-action");
    }
    expect(getToken("primary")).toContain("--ds-button--color: var(--ds-color-on-action, #FFFFFF)");
  });

  it("los estados leen los roles de feedback, con hover/active sobre el color fuerte", () => {
    for (const state of ["success", "error", "warning", "info"]) {
      for (const variant of ["primary", "secondary", "tertiary"]) {
        const css = getStateToken(variant, state);
        expect(css).not.toMatch(PRIMITIVE);
        expect(css).toContain(`var(--ds-color-${state}-hover, var(--ds-color-${state}, #`);
      }
      expect(getStateToken("primary", state)).toContain(`var(--ds-color-on-${state}, #FFFFFF)`);
    }
    expect(getStateToken("tertiary", "error")).toContain("--ds-button--text-decoration: underline");
    expect(getStateToken("otra", "error")).not.toContain(
      "--ds-button--background: var(--ds-color-error",
    );
  });

  it("un estado desconocido cae en el color de acción", () => {
    expect(getStateToken("primary", "otro")).toContain(
      "--ds-button--background: var(--ds-color-action, #17559B)",
    );
  });

  it("el fondo del botón primario sigue a --ds-color-action", async () => {
    const { el, inner } = await render(html`<${Button}>Guardar</${Button}>`);
    expect(getComputedStyle(inner).backgroundColor).toBe("rgb(23, 85, 155)"); // fallback #17559B
    el.style.setProperty("--ds-color-action", "rgb(1, 2, 3)");
    expect(getComputedStyle(inner).backgroundColor).toBe("rgb(1, 2, 3)");
  });

  it("state=error pinta con --ds-color-error y texto --ds-color-on-error", async () => {
    const { inner } = await render(html`<${Button} state="error">Borrar</${Button}>`);
    expect(getComputedStyle(inner).backgroundColor).toBe("rgb(174, 63, 70)"); // fallback #AE3F46
    expect(getComputedStyle(inner).color).toBe("rgb(255, 255, 255)");
  });
});
