import { html } from "@karinmelissa/config/html";
import { fixture } from "@karinmelissa/config/test-dom";
import { describe, test, expect, vi } from "vitest";
import { Switch } from "../index";

const track = (el: any) => el.shadowRoot.querySelector('[role="switch"]') as HTMLButtonElement;

describe("ds-switch", () => {
  test("props por defecto", async () => {
    const el: any = fixture(html`<${Switch}></${Switch}>`);
    await el.mounted;
    expect(el.checked).toBe(false);
    expect(el.disabled).toBe(false);
    expect(el.name).toBe("");
    expect(el.value).toBe("on");
    expect(el.label).toBe("");
    expect(el.ariaLabel).toBe("");
    expect(el.size).toBe("md");
    expect(track(el).getAttribute("aria-checked")).toBe("false");
  });

  test("refleja checked, disabled y size", async () => {
    const el: any = fixture(html`<${Switch} checked disabled size="sm"></${Switch}>`);
    await el.mounted;
    await el.updated;
    expect(el.hasAttribute("checked")).toBe(true);
    expect(el.hasAttribute("disabled")).toBe(true);
    expect(el.getAttribute("size")).toBe("sm");
    expect(track(el).getAttribute("aria-checked")).toBe("true");
    expect(track(el).disabled).toBe(true);
  });

  test("clic alterna y emite ds-change con checked, value y name", async () => {
    const el: any = fixture(html`<${Switch} name="news" value="yes"></${Switch}>`);
    await el.mounted;
    const onChange = vi.fn();
    el.addEventListener("ds-change", onChange);
    track(el).click();
    await el.updated;
    expect(el.checked).toBe(true);
    expect(track(el).getAttribute("aria-checked")).toBe("true");
    expect(onChange.mock.calls[0][0].detail).toEqual({ checked: true, value: "yes", name: "news" });
    track(el).click();
    await el.updated;
    expect(el.checked).toBe(false);
    expect(onChange).toHaveBeenCalledTimes(2);
  });

  test("clic en la etiqueta también alterna", async () => {
    const el: any = fixture(html`<${Switch} label="Animaciones"></${Switch}>`);
    await el.mounted;
    (el.shadowRoot.querySelector(".ds-switch-label") as HTMLElement).click();
    await el.updated;
    expect(el.checked).toBe(true);
  });

  test("deshabilitado no alterna ni emite", async () => {
    const el: any = fixture(html`<${Switch} disabled></${Switch}>`);
    await el.mounted;
    const onChange = vi.fn();
    el.addEventListener("ds-change", onChange);
    track(el).click();
    await el.updated;
    expect(el.checked).toBe(false);
    expect(onChange).not.toHaveBeenCalled();
  });

  test("ariaLabel nombra el switch solo sin etiqueta visible", async () => {
    const el: any = fixture(html`<${Switch} ariaLabel="Modo oscuro"></${Switch}>`);
    await el.mounted;
    expect(track(el).getAttribute("aria-label")).toBe("Modo oscuro");
    el.label = "Oscuro";
    await el.updated;
    expect(track(el).hasAttribute("aria-label")).toBe(false);
  });

  test("los huecos de iconos se ocultan si el slot está vacío", async () => {
    const el: any = fixture(
      html`<${Switch} ariaLabel="Modo oscuro"><span slot="start">☀</span></${Switch}>`,
    );
    await el.mounted;
    await new Promise((r) => setTimeout(r));
    await el.updated;
    const start = el.shadowRoot.querySelector(".ds-switch-icon-start");
    const end = el.shadowRoot.querySelector(".ds-switch-icon-end");
    expect(start.hidden).toBe(false);
    expect(end.hidden).toBe(true);
  });

  describe("formulario", () => {
    const inForm = async (inner: unknown) => {
      const form: HTMLFormElement = fixture(html`<form>${inner}</form>`);
      const el: any = form.querySelector("ds-switch");
      await el.mounted;
      await el.updated;
      return { form, el };
    };

    test("envía name=value solo mientras está encendido", async () => {
      const { form, el } = await inForm(html`<${Switch} name="news"></${Switch}>`);
      expect(new FormData(form).has("news")).toBe(false);
      track(el).click();
      await el.updated;
      expect(new FormData(form).get("news")).toBe("on");
    });

    test("form.reset() vuelve al estado inicial", async () => {
      const { form, el } = await inForm(html`<${Switch} name="news" checked></${Switch}>`);
      track(el).click();
      await el.updated;
      form.reset();
      await el.updated;
      expect(el.checked).toBe(true);
    });

    test("un fieldset deshabilitado lo deshabilita sin cambiar la prop disabled", async () => {
      const { form, el } = await inForm(
        html`<fieldset><${Switch} name="news"></${Switch}></fieldset>`,
      );
      form.querySelector("fieldset")!.disabled = true;
      // formDisabledCallback updates state, which renders on the next cycle
      await el.updated;
      await el.updated;
      expect(el.disabled).toBe(false);
      expect(track(el).disabled).toBe(true);
    });
  });

  test("cargar el módulo dos veces no lanza error", async () => {
    // a new URL makes the browser run index.tsx again, with ds-switch already defined
    // (vi.resetModules alone does not re-run an ES module in browser mode)
    const again = "../index.tsx?twice";
    await expect(import(/* @vite-ignore */ again)).resolves.toBeDefined();
    expect(customElements.get("ds-switch")).toBe(Switch);
  });
});
