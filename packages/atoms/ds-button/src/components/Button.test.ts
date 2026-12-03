import { describe, it, expect, vi } from "vitest";
import { fixture, html } from "@open-wc/testing";
import "../index";

/* Test :
PRIMERO => Comprueba que tus test falle.
1.- Que las propiedades seteadas por defecto en el componente sean correctamente asignadas.
2.- Si se actualiza una prop, que se actualice el componente.
3.- Accesibilidad (PENDING)
  3.1.- Que sea accesible por defecto
  3.2.- Que sea accesible en sus variantes de color
  3.3.- Que no sea accesible en alguna situación (?)
4.- Que el contenido se renderice en el slot correcto. (PENDING)
*/


describe("ds-button", () => {
  it("debe renderizar el contenido del slot", async () => {
    const el = await fixture(html`<ds-button>Click me</ds-button>`);
    expect(el?.textContent).toContain("Click me");
  });

  it("debe reflejar la prop 'variant'", async () => {
    const el = await fixture(html`<ds-button variant="secondary">Label</ds-button>`);
    expect(el.getAttribute("variant")).toBe("secondary");
  });

  it("debe reflejar la prop 'disabled'", async () => {
    const el = await fixture(html`<ds-button disabled>Label</ds-button>`);
    expect(el.hasAttribute("disabled")).toBe(true);
    const button = el.shadowRoot?.querySelector("button");
    expect(button?.disabled).toBe(true);
  });

  it("debe cambiar el tamaño según la prop 'size'", async () => {
    const el = await fixture(html`<ds-button size="lg">Label</ds-button>`);
    expect(el.getAttribute("size")).toBe("lg");
    const button = el.shadowRoot?.querySelector("button");
    expect(button?.className).toContain("button-size__lg");
  });

  it("reenvía aria-label al botón interno (botones solo-icono)", async () => {
    const el = await fixture(html`<ds-button icon aria-label="Cerrar"></ds-button>`);
    const button = el.shadowRoot?.querySelector("button");
    expect(button?.getAttribute("aria-label")).toBe("Cerrar");
  });

  it("no agrega aria-label vacío cuando no se define", async () => {
    const el = await fixture(html`<ds-button>Label</ds-button>`);
    const button = el.shadowRoot?.querySelector("button");
    expect(button?.hasAttribute("aria-label")).toBe(false);
  });

  it("marca aria-busy y deshabilita mientras carga", async () => {
    const el = await fixture(html`<ds-button loading>Label</ds-button>`);
    const button = el.shadowRoot?.querySelector("button");
    expect(button?.getAttribute("aria-busy")).toBe("true");
    expect(button?.disabled).toBe(true);
  });

	it("cargar el módulo dos veces no lanza error (doble registro del custom element)", async () => {
		vi.resetModules();
		await expect(import("../index")).resolves.toBeDefined();
	});
});