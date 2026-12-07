import { html } from "@karinmelissa/config/html";
import { fixture } from "@karinmelissa/config/test-dom";
import { describe, test, expect, vi } from "vitest";
import { Radio, RadioGroup } from "../index";

const options = html`
  <${Radio} value="a" label="A"></${Radio}>
  <${Radio} value="b" label="B"></${Radio}>
  <${Radio} value="c" label="C"></${Radio}>
`;

async function group(attrs: Record<string, unknown> = {}, inner: unknown = options) {
  const el: any = fixture(html`<${RadioGroup} ...${attrs}>${inner}</${RadioGroup}>`);
  await el.mounted;
  await el.updated;
  const radios = [...el.querySelectorAll("ds-radio")] as any[];
  await Promise.all(radios.map((r) => r.updated));
  return { el, radios };
}

const key = (target: Element, k: string) =>
  target.dispatchEvent(new KeyboardEvent("keydown", { key: k, bubbles: true, cancelable: true }));

const settle = async (el: any, radios: any[]) => {
  await el.updated;
  await Promise.all(radios.map((r) => r.updated));
};

describe("ds-radio-group", () => {
  test("props por defecto y role radiogroup", async () => {
    const { el, radios } = await group();
    expect(el.name).toBe("");
    expect(el.value).toBe("");
    expect(el.state).toBe("default");
    expect(el.required).toBe(false);
    expect(el.disabled).toBe(false);
    expect(el.requiredMessage).toBe("Selecciona una opción.");
    expect(el.shadowRoot.querySelector('[role="radiogroup"]')).not.toBeNull();
    expect(radios.every((r) => !r.checked)).toBe(true);
  });

  test("sin valor, solo la primera opción habilitada está en el orden de tabulación", async () => {
    const { radios } = await group();
    expect(radios.map((r) => r.getAttribute("tabindex"))).toEqual(["0", "-1", "-1"]);
  });

  test("value marca la opción y la deja como única parada de tabulación", async () => {
    const { el, radios } = await group({ value: "b" });
    expect(radios.map((r) => r.checked)).toEqual([false, true, false]);
    expect(radios[1].getAttribute("aria-checked")).toBe("true");
    expect(radios.map((r) => r.getAttribute("tabindex"))).toEqual(["-1", "0", "-1"]);
    el.value = "c";
    await settle(el, radios);
    expect(radios.map((r) => r.checked)).toEqual([false, false, true]);
    expect(el.getAttribute("value")).toBe("c");
  });

  test("clic selecciona y emite ds-change con value y name", async () => {
    const { el, radios } = await group({ name: "plan" });
    const onChange = vi.fn();
    el.addEventListener("ds-change", onChange);
    radios[2].click();
    await settle(el, radios);
    expect(el.value).toBe("c");
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange.mock.calls[0][0].detail).toEqual({ value: "c", name: "plan" });
  });

  test("las flechas mueven y seleccionan, dando la vuelta en los extremos", async () => {
    const { el, radios } = await group({ value: "a" });
    key(radios[0], "ArrowDown");
    await settle(el, radios);
    expect(el.value).toBe("b");
    key(radios[1], "ArrowRight");
    await settle(el, radios);
    expect(el.value).toBe("c");
    key(radios[2], "ArrowDown");
    await settle(el, radios);
    expect(el.value).toBe("a");
    key(radios[0], "ArrowUp");
    await settle(el, radios);
    expect(el.value).toBe("c");
    key(radios[2], "ArrowLeft");
    await settle(el, radios);
    expect(el.value).toBe("b");
  });

  test("las flechas saltan las opciones deshabilitadas", async () => {
    const { el, radios } = await group(
      { value: "a" },
      html`
        <${Radio} value="a" label="A"></${Radio}>
        <${Radio} value="b" label="B" disabled></${Radio}>
        <${Radio} value="c" label="C"></${Radio}>
      `,
    );
    key(radios[0], "ArrowDown");
    await settle(el, radios);
    expect(el.value).toBe("c");
  });

  test("Espacio selecciona la opción con foco; otras teclas no hacen nada", async () => {
    const { el, radios } = await group();
    key(radios[1], "Enter");
    await settle(el, radios);
    expect(el.value).toBe("");
    key(radios[1], " ");
    await settle(el, radios);
    expect(el.value).toBe("b");
  });

  test("deshabilitado: no cambia y ninguna opción es tabulable", async () => {
    const { el, radios } = await group({ disabled: true });
    radios[1].click();
    key(radios[0], "ArrowDown");
    await settle(el, radios);
    expect(el.value).toBe("");
    expect(radios.every((r) => r.getAttribute("tabindex") === "-1")).toBe(true);
    expect(el.shadowRoot.querySelector('[role="radiogroup"]').getAttribute("aria-disabled")).toBe(
      "true",
    );
  });

  test("leyenda y ayuda nombran y describen el grupo; error marca aria-invalid", async () => {
    const { el } = await group({
      label: "Disponibilidad",
      helperText: "Elige una",
      state: "error",
    });
    const rg = el.shadowRoot.querySelector('[role="radiogroup"]');
    expect(rg.getAttribute("aria-labelledby")).toBe("label");
    expect(el.shadowRoot.getElementById("label").textContent).toBe("Disponibilidad");
    expect(rg.getAttribute("aria-describedby")).toBe("helper");
    expect(rg.getAttribute("aria-invalid")).toBe("true");
  });

  describe("formulario", () => {
    const inForm = async (attrs: Record<string, unknown>) => {
      const form: HTMLFormElement = fixture(
        html`<form><${RadioGroup} ...${attrs}>${options}</${RadioGroup}></form>`,
      );
      const el: any = form.querySelector("ds-radio-group");
      await el.mounted;
      await el.updated;
      const radios = [...el.querySelectorAll("ds-radio")] as any[];
      return { form, el, radios };
    };

    test("envía name=value del valor elegido", async () => {
      const { form, el, radios } = await inForm({ name: "plan" });
      expect(new FormData(form).has("plan")).toBe(false);
      radios[1].click();
      await settle(el, radios);
      expect(new FormData(form).get("plan")).toBe("b");
    });

    test("form.reset() vuelve al valor inicial", async () => {
      const { form, el, radios } = await inForm({ name: "plan", value: "a" });
      radios[2].click();
      await settle(el, radios);
      form.reset();
      await settle(el, radios);
      expect(el.value).toBe("a");
      expect(new FormData(form).get("plan")).toBe("a");
    });

    test("required sin valor invalida el formulario con requiredMessage", async () => {
      const { form, el, radios } = await inForm({ name: "plan", required: true });
      expect(form.checkValidity()).toBe(false);
      expect(el.validationMessage).toBe("Selecciona una opción.");
      radios[0].click();
      await settle(el, radios);
      expect(form.checkValidity()).toBe(true);
    });

    test("un fieldset deshabilitado lo deshabilita sin cambiar la prop disabled", async () => {
      const form: HTMLFormElement = fixture(
        html`<form><fieldset><${RadioGroup} name="plan">${options}</${RadioGroup}></fieldset></form>`,
      );
      const el: any = form.querySelector("ds-radio-group");
      await el.mounted;
      form.querySelector("fieldset")!.disabled = true;
      await el.updated;
      const radios = [...el.querySelectorAll("ds-radio")] as any[];
      await settle(el, radios);
      expect(el.disabled).toBe(false);
      expect(radios.every((r) => r.getAttribute("tabindex") === "-1")).toBe(true);
    });
  });
});
