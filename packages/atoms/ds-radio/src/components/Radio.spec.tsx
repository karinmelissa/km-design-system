import { html } from "@karinmelissa/config/html";
import { fixture } from "@karinmelissa/config/test-dom";
import { describe, test, expect } from "vitest";
import { Radio } from "../index";

describe("ds-radio", () => {
  test("props por defecto", async () => {
    const el: any = fixture(html`<${Radio}></${Radio}>`);
    await el.mounted;
    expect(el.value).toBe("");
    expect(el.label).toBe("");
    expect(el.checked).toBe(false);
    expect(el.disabled).toBe(false);
  });

  test("el host es el radio, con aria-checked y aria-disabled", async () => {
    const el: any = fixture(html`<${Radio} label="Freelance" disabled></${Radio}>`);
    await el.mounted;
    expect(el.getAttribute("role")).toBe("radio");
    expect(el.getAttribute("aria-checked")).toBe("false");
    expect(el.getAttribute("aria-disabled")).toBe("true");
    expect(el.shadowRoot.querySelector(".ds-radio-label").textContent).toBe("Freelance");
  });

  test("refleja checked y actualiza aria-checked", async () => {
    const el: any = fixture(html`<${Radio} value="a"></${Radio}>`);
    await el.mounted;
    el.checked = true;
    await el.updated;
    expect(el.hasAttribute("checked")).toBe(true);
    expect(el.getAttribute("aria-checked")).toBe("true");
  });

  test("cargar el módulo dos veces no lanza error", async () => {
    // a new URL makes the browser run index.tsx again, with ds-radio already defined
    // (vi.resetModules alone does not re-run an ES module in browser mode)
    const again = "../index.tsx?twice";
    await expect(import(/* @vite-ignore */ again)).resolves.toBeDefined();
    expect(customElements.get("ds-radio")).toBe(Radio);
  });
});
