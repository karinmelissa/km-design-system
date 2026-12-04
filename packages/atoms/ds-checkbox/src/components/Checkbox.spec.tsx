import { html } from "@karinmelissa/config/html";
import { fixture } from "@karinmelissa/config/test-dom";
import { Checkbox } from "../index";
import { describe, test, expect } from "vitest";

describe("Checkbox", () => {
  test("renders with default props", async () => {
    const el = await fixture(html`<${Checkbox}></${Checkbox}>`);
    await el.mounted;

    expect(el).to.have.property("checked").to.equal(false);
    expect(el).to.have.property("disabled").to.equal(false);
    expect(el).to.have.property("indeterminate").to.equal(false);
    expect(el).to.have.property("label").to.equal("");
    expect(el).to.have.property("helperText").to.equal("");
    expect(el).to.have.property("labelPosition").to.equal("right");
  });

  test("reflects checked as attribute", async () => {
    const el = await fixture(html`<${Checkbox} checked />`);
    await el.updated;

    expect(el).to.have.property("checked").to.equal(true);
    expect(el.getAttribute("checked")).not.to.be.null;
  });

  test("reflects disabled as attribute", async () => {
    const el = await fixture(html`<${Checkbox} disabled />`);
    await el.updated;

    expect(el).to.have.property("disabled").to.equal(true);
  });

  test("reflects indeterminate as attribute", async () => {
    const el = await fixture(html`<${Checkbox} indeterminate />`);
    await el.updated;

    expect(el).to.have.property("indeterminate").to.equal(true);
  });

  test("reflects labelPosition as attribute", async () => {
    const el = await fixture(html`<${Checkbox} label-position="left" />`);
    await el.updated;

    expect(el).to.have.property("labelPosition").to.equal("left");
  });

  test("updates checked reactively", async () => {
    const el = await fixture(html`<${Checkbox} />`);
    await el.updated;

    el.checked = true;
    await el.updated;

    expect(el).to.have.property("checked").to.equal(true);
  });

  test("toggles checked on click", async () => {
    const el = await fixture(html`<${Checkbox} />`);
    await el.mounted;

    el.shadowRoot.querySelector(".ds-checkbox-wrapper").click();
    await el.updated;

    expect(el).to.have.property("checked").to.equal(true);
  });

  test("clears indeterminate on click and sets checked true", async () => {
    const el = await fixture(html`<${Checkbox} indeterminate />`);
    await el.mounted;

    el.shadowRoot.querySelector(".ds-checkbox-wrapper").click();
    await el.updated;

    expect(el).to.have.property("indeterminate").to.equal(false);
    expect(el).to.have.property("checked").to.equal(true);
  });

  test("does not toggle when disabled", async () => {
    const el = await fixture(html`<${Checkbox} disabled />`);
    await el.mounted;

    el.shadowRoot.querySelector(".ds-checkbox-wrapper").click();
    await el.updated;

    expect(el).to.have.property("checked").to.equal(false);
  });

  describe("teclado y accesibilidad", () => {
    const wrapper = (el: any) => el.shadowRoot.querySelector(".ds-checkbox-wrapper");
    const key = (el: any, k: string) =>
      wrapper(el).dispatchEvent(
        new KeyboardEvent("keydown", { key: k, bubbles: true, cancelable: true }),
      );

    test("Espacio y Enter alternan checked; otras teclas no", async () => {
      const el: any = await fixture(html`<${Checkbox} />`);
      await el.mounted;
      key(el, " ");
      await el.updated;
      expect(el.checked).toBe(true);
      key(el, "Enter");
      await el.updated;
      expect(el.checked).toBe(false);
      key(el, "a");
      await el.updated;
      expect(el.checked).toBe(false);
    });

    test("expone aria-checked true/false/mixed y aria-disabled", async () => {
      const el: any = await fixture(html`<${Checkbox} />`);
      await el.mounted;
      expect(wrapper(el).getAttribute("role")).toBe("checkbox");
      expect(wrapper(el).getAttribute("aria-checked")).toBe("false");
      el.checked = true;
      await el.updated;
      expect(wrapper(el).getAttribute("aria-checked")).toBe("true");
      el.indeterminate = true;
      await el.updated;
      expect(wrapper(el).getAttribute("aria-checked")).toBe("mixed");
      el.disabled = true;
      await el.updated;
      expect(wrapper(el).getAttribute("aria-disabled")).toBe("true");
      expect(wrapper(el).getAttribute("tabindex")).toBe("-1");
    });

    test("renderiza etiqueta, texto de ayuda y posición izquierda", async () => {
      const el: any = await fixture(
        html`<${Checkbox} label="Acepto" helper-text="Obligatorio" label-position="left" />`,
      );
      await el.mounted;
      expect(el.shadowRoot.querySelector(".ds-checkbox-label").textContent).toBe("Acepto");
      expect(el.shadowRoot.querySelector(".ds-checkbox-helper").textContent).toBe("Obligatorio");
      expect(wrapper(el).classList.contains("label-left")).toBe(true);
      // the label names the box; the helper text describes it instead of joining the name
      const label = el.shadowRoot.getElementById(wrapper(el).getAttribute("aria-labelledby"));
      const helper = el.shadowRoot.getElementById(wrapper(el).getAttribute("aria-describedby"));
      expect(label.textContent).toBe("Acepto");
      expect(helper.textContent).toBe("Obligatorio");
    });

    test("emite ds-change con checked, value y name", async () => {
      const el: any = await fixture(html`<${Checkbox} name="terms" value="yes" />`);
      await el.mounted;
      let detail: any = null;
      el.addEventListener("ds-change", (e: CustomEvent) => (detail = e.detail));
      wrapper(el).click();
      await el.updated;
      expect(detail).toEqual({ checked: true, value: "yes", name: "terms" });
    });
  });
});

describe("ds-checkbox 2.0", () => {
  const formWith = async (inner: unknown) => {
    const form: HTMLFormElement = fixture(html`<form>${inner}</form>`);
    const el: any = form.querySelector("ds-checkbox");
    await el.mounted;
    await el.updated;
    return { form, el, box: () => el.shadowRoot.querySelector('[role="checkbox"]') as HTMLElement };
  };

  test("emite solo ds-change con el detail (3.0 quitó ChangeCheckbox)", async () => {
    const el: any = fixture(html`<${Checkbox} name="t" value="y"></${Checkbox}>`);
    await el.mounted;
    const seen: [string, unknown][] = [];
    const on = (e: Event) => seen.push([e.type, (e as CustomEvent).detail]);
    for (const t of ["ds-change", "ChangeCheckbox"]) document.addEventListener(t, on);
    el.shadowRoot.querySelector('[role="checkbox"]').click();
    await el.updated;
    for (const t of ["ds-change", "ChangeCheckbox"]) document.removeEventListener(t, on);
    expect(seen).toEqual([["ds-change", { checked: true, value: "y", name: "t" }]]);
  });

  test('envía name=value solo mientras está marcado (value por defecto "on")', async () => {
    const { form, box } = await formWith(html`<${Checkbox} name="terms"></${Checkbox}>`);
    expect(new FormData(form).has("terms")).toBe(false);
    box().click();
    await (form.querySelector("ds-checkbox") as any).updated;
    expect(new FormData(form).get("terms")).toBe("on");
  });

  test("form.reset() vuelve al estado inicial sin emitir eventos", async () => {
    const { form, el, box } = await formWith(
      html`<${Checkbox} name="terms" value="yes" checked></${Checkbox}>`,
    );
    box().click();
    await el.updated;
    expect(el.checked).toBe(false);
    let events = 0;
    el.addEventListener("ds-change", () => events++);
    form.reset();
    await el.updated;
    await el.updated;
    expect(el.checked).toBe(true);
    expect(new FormData(form).get("terms")).toBe("yes");
    expect(events).toBe(0);
  });

  test("un fieldset deshabilitado lo deshabilita sin cambiar la prop disabled", async () => {
    const form: HTMLFormElement = fixture(
      html`<form><fieldset><${Checkbox} name="terms"></${Checkbox}></fieldset></form>`,
    );
    const el: any = form.querySelector("ds-checkbox");
    await el.mounted;
    form.querySelector("fieldset")!.disabled = true;
    await el.updated;
    await el.updated;
    const box = el.shadowRoot.querySelector('[role="checkbox"]');
    expect(box.getAttribute("aria-disabled")).toBe("true");
    box.click();
    await el.updated;
    expect(el.checked).toBe(false);
    expect(el.disabled).toBe(false);
  });

  test("required sin marcar invalida el formulario", async () => {
    const { form, el, box } = await formWith(
      html`<${Checkbox} name="terms" required></${Checkbox}>`,
    );
    expect(form.checkValidity()).toBe(false);
    expect(el.validity.valueMissing).toBe(true);
    box().click();
    await el.updated;
    expect(form.checkValidity()).toBe(true);
  });
});

describe("Checkbox: requiredMessage", () => {
  const invalidWith = async (template: ReturnType<typeof html>) => {
    const form: HTMLFormElement = fixture(html`<form>${template}</form>`);
    const el: any = form.querySelector("ds-checkbox");
    await el.mounted;
    await el.updated;
    return el;
  };

  test("por defecto el mensaje es el español de 2.x", async () => {
    const el = await invalidWith(html`<${Checkbox} name="t" required></${Checkbox}>`);
    expect(el.requiredMessage).toBe("Marca esta casilla para continuar.");
    expect(el.validationMessage).toBe("Marca esta casilla para continuar.");
  });

  test("requiredMessage cambia el mensaje de validación", async () => {
    const el = await invalidWith(
      html`<${Checkbox} name="t" required requiredMessage="Accept the terms to continue."></${Checkbox}>`,
    );
    expect(el.validationMessage).toBe("Accept the terms to continue.");
  });
});
