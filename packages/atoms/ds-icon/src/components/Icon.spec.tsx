import { html } from "@karinmelissa/config/html";
import { fixture } from "@karinmelissa/config/test-dom";
import { describe, test, expect, vi } from "vitest";
import { Icon, icons, iconNames } from "../index";

const svgOf = (el: any): SVGSVGElement | null => el.shadowRoot.querySelector("svg");

describe("ds-icon", () => {
  test("props por defecto", async () => {
    const el: any = fixture(html`<${Icon}></${Icon}>`);
    await el.mounted;
    expect(el.name).toBeUndefined();
    expect(el.size).toBe(24);
    expect(el.label).toBe("");
  });

  test("sin name o con un name desconocido no dibuja nada", async () => {
    const empty: any = fixture(html`<${Icon}></${Icon}>`);
    await empty.mounted;
    expect(svgOf(empty)).toBeNull();
    const unknown: any = fixture(html`<${Icon} name="nope"></${Icon}>`);
    await unknown.mounted;
    expect(svgOf(unknown)).toBeNull();
  });

  test.each(iconNames)("dibuja %s con su viewBox y su path", async (name) => {
    const el: any = fixture(html`<${Icon} name=${name}></${Icon}>`);
    await el.mounted;
    const svg = svgOf(el)!;
    expect(svg.getAttribute("viewBox")).toBe(icons[name].viewBox);
    expect(svg.querySelector("path")!.getAttribute("d")).toBe(icons[name].d);
    expect(svg.getAttribute("fill")).toBe("currentColor");
  });

  test("refleja name y size, y size define el ancho y el alto", async () => {
    const el: any = fixture(html`<${Icon} name="close" size=${16}></${Icon}>`);
    await el.mounted;
    await el.updated;
    expect(el.getAttribute("name")).toBe("close");
    expect(el.getAttribute("size")).toBe("16");
    const box = svgOf(el)!.getBoundingClientRect();
    expect([box.width, box.height]).toEqual([16, 16]);
  });

  test("un size no positivo vuelve a 24", async () => {
    const el: any = fixture(html`<${Icon} name="close" size=${0}></${Icon}>`);
    await el.mounted;
    expect(svgOf(el)!.getAttribute("width")).toBe("24");
  });

  test("sin label es decorativo; con label es una imagen con nombre", async () => {
    const el: any = fixture(html`<${Icon} name="warning"></${Icon}>`);
    await el.mounted;
    expect(svgOf(el)!.getAttribute("aria-hidden")).toBe("true");
    expect(svgOf(el)!.hasAttribute("role")).toBe(false);

    el.label = "Advertencia";
    await el.updated;
    expect(svgOf(el)!.getAttribute("role")).toBe("img");
    expect(svgOf(el)!.getAttribute("aria-label")).toBe("Advertencia");
    expect(svgOf(el)!.hasAttribute("aria-hidden")).toBe(false);
  });

  test("cambia de icono al cambiar name", async () => {
    const el: any = fixture(html`<${Icon} name="eye"></${Icon}>`);
    await el.mounted;
    el.name = "eye-off";
    await el.updated;
    expect(svgOf(el)!.querySelector("path")!.getAttribute("d")).toBe(icons["eye-off"].d);
  });

  test("toma el color del contexto o de --ds-icon--color", async () => {
    const wrapper: any = fixture(
      html`<div style="color: rgb(200, 0, 0)"><${Icon} name="info"></${Icon}></div>`,
    );
    const el: any = wrapper.querySelector("ds-icon");
    await el.mounted;
    expect(getComputedStyle(svgOf(el)!).color).toBe("rgb(200, 0, 0)");

    wrapper.style.setProperty("--ds-icon--color", "rgb(0, 0, 200)");
    expect(getComputedStyle(svgOf(el)!).color).toBe("rgb(0, 0, 200)");
  });

  test("cargar el módulo dos veces no lanza error", async () => {
    vi.resetModules();
    await expect(import("../index")).resolves.toBeDefined();
  });
});
