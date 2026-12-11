import { html } from "@karinmelissa/config/html";
import { fixture } from "@karinmelissa/config/test-dom";
import { describe, test, expect } from "vitest";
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
    expect(svg.getAttribute("fill")).toBe("none");
    expect(svg.getAttribute("stroke")).toBe("currentColor");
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

  test("el set es el de KM más success y eye-off, y conserva los nombres de 3.x", () => {
    expect(iconNames).toHaveLength(37);
    for (const name of [
      "close",
      "eye",
      "eye-off",
      "chevron-down",
      "success",
      "error",
      "warning",
      "info",
      "check",
      "minus",
    ])
      expect(iconNames).toContain(name);
    for (const name of iconNames) expect(icons[name].viewBox).toBe("0 0 24 24");
  });

  test("el trazo sale del estilo (grosor, terminación y unión) y no escala con size", async () => {
    const wrapper: any = fixture(
      html`<div style="--ds-icon-stroke: 2; --ds-icon-cap: round; --ds-icon-join: round"><${Icon} name="check" size=${16}></${Icon}></div>`,
    );
    const el: any = wrapper.querySelector("ds-icon");
    await el.mounted;
    const path = getComputedStyle(svgOf(el)!.querySelector("path")!);
    expect(path.strokeWidth).toBe("2px");
    expect(path.strokeLinecap).toBe("round");
    expect(path.strokeLinejoin).toBe("round");
    expect(path.getPropertyValue("vector-effect")).toBe("non-scaling-stroke");
  });

  test("sin tokens de estilo usa el trazo de Terminal (1.5, cuadrado, en ángulo)", async () => {
    const el: any = fixture(html`<${Icon} name="close"></${Icon}>`);
    await el.mounted;
    const path = getComputedStyle(svgOf(el)!.querySelector("path")!);
    expect(path.strokeWidth).toBe("1.5px");
    expect(path.strokeLinecap).toBe("square");
    expect(path.strokeLinejoin).toBe("miter");
  });

  test("cargar el módulo dos veces no lanza error", async () => {
    // a new URL makes the browser run index.tsx again, with ds-icon already defined
    // (vi.resetModules alone does not re-run an ES module in browser mode)
    const again = "../index.tsx?twice";
    await expect(import(/* @vite-ignore */ again)).resolves.toBeDefined();
    expect(customElements.get("ds-icon")).toBe(Icon);
  });
});
