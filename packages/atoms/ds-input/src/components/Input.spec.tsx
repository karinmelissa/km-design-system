import { html } from "@karinmelissa/config/html";
import { fixture } from "@karinmelissa/config/test-dom";
import { Input } from "../index";

describe("Input component", () => {
  let inputComponent: any;
  beforeEach(async () => {
    inputComponent = await fixture(html`<${Input} />`);
  });

  test("Las propiedades por defecto son pasadas correctamente", async () => {
    expect(inputComponent).to.have.property("disabled").to.be.false;
    // 3.0: visible texts default to empty
    expect(inputComponent).to.have.property("label").to.be.equal("");
    expect(inputComponent).to.have.property("helperText").to.be.equal("");
    expect(inputComponent).to.have.property("placeholder").to.be.equal("");
    expect(inputComponent).to.have.property("value").to.be.equal("");
    expect(inputComponent).not.to.have.property("inputId");
    expect(inputComponent.shadowRoot.querySelector("label")).toBeNull();
    expect(inputComponent).to.have.property("type").to.be.equal("text");
    expect(inputComponent).to.have.property("state").to.be.equal("default");
  });

  test("El input se actualiza al cambiar state y con helperText", async () => {
    let state = "error";
    const helperText = "Text Message";
    let input = await fixture(html`<${Input} state=${state} helperText=${helperText} />`);
    await input.updated;
    expect(input).to.have.property("state").to.be.equal(state);

    state = "success";
    input = await fixture(html`<${Input} state=${state} helperText=${helperText} />`);
    await input.mounted;
    expect(input).to.have.property("state").to.be.equal(state);
  });

  test("El input se actualiza al estar disabled y con helperText", async () => {
    let disabled = true;
    const helperText = "Text Message";
    let input = await fixture(html`<${Input} disabled=${disabled} helperText=${helperText} />`);
    await input.updated;
    expect(input).to.have.property("disabled").to.be.equal(disabled);

    disabled = false;
    input = await fixture(html`<${Input} disabled=${disabled} helperText=${helperText} />`);
    await input.mounted;
    expect(input).to.have.property("disabled").to.be.equal(disabled);
  });

  test("El input se actualiza al cambiar la prop type", async () => {
    let type = "text";
    let input = await fixture(html`<${Input} type=${type} />`);
    await input.updated;
    expect(input).to.have.property("type").to.be.equal(type);

    type = "password";
    input = await fixture(html`<${Input} type=${type} />`);
    await input.mounted;
    expect(input).to.have.property("type").to.be.equal(type);
  });

  test("El input esta vacio", async () => {
    const value = "";
    const input = await fixture(html`<${Input} value=${value} />`);
    await input.updated;
    expect(input).to.have.property("value").to.be.equal(value);
  });

  test("Input have helperText", async () => {
    const helperText = "Text Message";
    const input = await fixture(html`<${Input} helperText=${helperText} />`);
    await input.mounted;
    expect(input).to.have.property("helperText").to.be.equal(helperText);
  });

  test("Input se actualiza al cambiar la prop required ", async () => {
    let value = false;
    let input = await fixture(html`<${Input} required="${value}" />`);
    await input.mounted;
    expect(input.required).to.be.equal(value);

    value = true;
    input = await fixture(html`<${Input} required="${value}" />`);
    await input.updated;
    expect(input.required).to.be.equal(value);
  });

  test("Input change value ", async () => {
    const label = "Label";
    const component = fixture(html`<${Input} id="input1" label=${label} />`);
    await component.mounted;
    const inputElement = component.shadowRoot.querySelector("input");
    inputElement.value = "hola";
    const eventFired = new Promise((resolve) => {
      inputElement.addEventListener("ChangeInput", resolve);
    });
    inputElement.dispatchEvent(new Event("ChangeInput"));
    await component.updated;
    await expect(eventFired).resolves.toBeTruthy();
  });

  test("Input se actualiza al escribir", async () => {
    const input = await fixture(html`<${Input} />`);
    await input.mounted;
    const inputElement = input.shadowRoot.querySelector("input");
    inputElement.value = "hola";
    const eventFired = new Promise((resolve) => {
      inputElement.addEventListener("ChangeOnInput", resolve);
    });
    inputElement.dispatchEvent(new Event("ChangeOnInput"));
    await input.updated;
    await expect(eventFired).resolves.toBeTruthy();
  });

  test("Input test CustomEvent ds-input", async () => {
    const label = "label";
    const value = "hola";
    const type = "text";

    const input = await fixture(html`<${Input} type=${type} value=${value} label=${label} />`);
    await input.mounted;
    const element = input.shadowRoot.querySelector("input");
    element.value = "";
    element.dispatchEvent(new Event("input"));
    await input.updated;

    element.value = "hiii";
    element.dispatchEvent(new Event("input"));
    await input.updated;

    expect(input.shadowRoot.querySelector("input").value).to.be.equal("hiii");
  });

  it("Input test CustomEvent ds-change ", async () => {
    const input = await fixture(html`<${Input} id="input1" />`);
    await input.mounted;
    const element = input.shadowRoot.querySelector("input");
    element.value = "";
    element.dispatchEvent(new Event("change"));

    await input.updated;
    element.value = "hola";
    element.dispatchEvent(new Event("change"));
    await input.updated;

    expect(input.shadowRoot.querySelector("input").value).to.be.equal("hola");
  });

  describe("accesibilidad", () => {
    test("nombra el input con <label for> y lo describe con el texto de ayuda", async () => {
      const el = await fixture(
        html`<${Input} label="Correo" helper-text="Usa tu correo de trabajo" />`,
      );
      await el.mounted;
      const input = el.shadowRoot.querySelector("input");
      const label = el.shadowRoot.querySelector("label");
      expect(label.htmlFor).toBe(input.id);
      expect(label.textContent).toBe("Correo");
      expect(input.labels[0]).toBe(label);
      // KM anatomy: the label sits above the box, and no fieldset/group wraps the field
      expect(el.shadowRoot.querySelector("fieldset")).toBeNull();
      expect(label.compareDocumentPosition(el.shadowRoot.querySelector(".box"))).toBe(
        Node.DOCUMENT_POSITION_FOLLOWING,
      );
      expect(input.getAttribute("aria-describedby")).toBe("helper");
      expect(el.shadowRoot.getElementById("helper").textContent.trim()).toBe(
        "Usa tu correo de trabajo",
      );
    });

    test("marca aria-invalid en estado de error", async () => {
      const el = await fixture(html`<${Input} state="error" />`);
      await el.mounted;
      expect(el.shadowRoot.querySelector("input").getAttribute("aria-invalid")).toBe("true");
    });

    test("el botón de contraseña es un <button> con nombre y estado", async () => {
      const el = await fixture(html`<${Input} type="password" />`);
      await el.mounted;
      const toggle = el.shadowRoot.querySelector("button.password-toggle");
      expect(toggle).not.toBeNull();
      expect(toggle.getAttribute("type")).toBe("button");
      expect(toggle.getAttribute("aria-label")).toBe("Mostrar contraseña");
      expect(toggle.getAttribute("aria-pressed")).toBe("false");
      toggle.click();
      await el.updated;
      expect(el.shadowRoot.querySelector("input").getAttribute("type")).toBe("text");
      expect(toggle.getAttribute("aria-label")).toBe("Ocultar contraseña");
      expect(toggle.getAttribute("aria-pressed")).toBe("true");
    });

    test("no refleja el valor escrito como atributo del host", async () => {
      const el = await fixture(html`<${Input} type="password" />`);
      await el.mounted;
      const input = el.shadowRoot.querySelector("input");
      input.value = "secreto";
      input.dispatchEvent(new Event("input"));
      await el.updated;
      expect(el.value).toBe("secreto");
      expect(el.hasAttribute("value")).toBe(false);
    });
  });
});

describe("ds-input 2.0", () => {
  const typeInto = async (el: any, text: string) => {
    const field = el.shadowRoot.querySelector("input") as HTMLInputElement;
    field.value = text;
    field.dispatchEvent(new Event("input", { bubbles: true, composed: true }));
    await el.updated;
    return field;
  };

  test("emite solo ds-input y ds-change con el texto (3.0 quitó OnInput/OnChange)", async () => {
    const el: any = fixture(html`<${Input} name="q"></${Input}>`);
    await el.mounted;
    const seen: [string, unknown][] = [];
    const on = (e: Event) => seen.push([e.type, (e as CustomEvent).detail]);
    const types = ["ds-input", "OnInput", "ds-change", "OnChange"];
    for (const type of types) document.addEventListener(type, on);
    const field = await typeInto(el, "hola");
    field.dispatchEvent(new Event("change", { bubbles: true }));
    await el.updated;
    for (const type of types) document.removeEventListener(type, on);
    expect(seen).toEqual([
      ["ds-input", "hola"],
      ["ds-change", "hola"],
    ]);
  });

  test("envía name=value, expone form y vuelve al valor inicial con form.reset()", async () => {
    const form: HTMLFormElement = fixture(
      html`<form><${Input} name="email" value="a@b.c"></${Input}></form>`,
    );
    const el: any = form.querySelector("ds-input");
    await el.mounted;
    await el.updated;
    expect(el.form).toBe(form);
    expect(new FormData(form).get("email")).toBe("a@b.c");
    await typeInto(el, "x@y.z");
    expect(new FormData(form).get("email")).toBe("x@y.z");
    form.reset();
    await el.updated;
    await el.updated;
    expect(el.value).toBe("a@b.c");
    expect(new FormData(form).get("email")).toBe("a@b.c");
  });

  test("el atributo form asocia el campo a un formulario fuera de su árbol", async () => {
    const root: HTMLElement = fixture(
      html`<div><form id="ds-input-f"></form><${Input} name="q" form="ds-input-f" value="x"></${Input}></div>`,
    );
    const el: any = root.querySelector("ds-input");
    await el.mounted;
    await el.updated;
    expect(new FormData(root.querySelector("form")!).get("q")).toBe("x");
  });

  test("refleja la validez nativa: required y pattern", async () => {
    const form: HTMLFormElement = fixture(
      html`<form><${Input} name="zip" pattern="[0-9]{5}" required></${Input}></form>`,
    );
    const el: any = form.querySelector("ds-input");
    await el.mounted;
    await el.updated;
    expect(el.validity.valueMissing).toBe(true);
    expect(form.checkValidity()).toBe(false);
    await typeInto(el, "12a");
    expect(el.validity.patternMismatch).toBe(true);
    await typeInto(el, "12345");
    expect(form.checkValidity()).toBe(true);
  });

  test("un fieldset deshabilitado deshabilita el input interno y lo excluye del formulario", async () => {
    const form: HTMLFormElement = fixture(
      html`<form><fieldset disabled><${Input} name="q" value="x"></${Input}></fieldset></form>`,
    );
    const el: any = form.querySelector("ds-input");
    await el.mounted;
    await el.updated;
    await el.updated;
    expect(el.shadowRoot.querySelector("input").disabled).toBe(true);
    expect(el.disabled).toBe(false);
    expect(new FormData(form).has("q")).toBe(false);
  });

  test("el evento input nativo sale del host una sola vez, con el host como target", async () => {
    const el: any = fixture(html`<${Input} name="q"></${Input}>`);
    await el.mounted;
    const targets: EventTarget[] = [];
    const on = (e: Event) => targets.push(e.target!);
    document.addEventListener("input", on);
    const field = el.shadowRoot.querySelector("input") as HTMLInputElement;
    field.value = "a";
    field.dispatchEvent(new InputEvent("input", { bubbles: true, composed: true }));
    await el.updated;
    document.removeEventListener("input", on);
    expect(targets).toEqual([el]);
  });

  test("type, inputMode y autocapitalize llegan al input interno; email valida el formato", async () => {
    const form: HTMLFormElement = fixture(
      html`<form><${Input} name="mail" type="email" inputMode="email" autocapitalize="none" autocomplete="email"></${Input}></form>`,
    );
    const el: any = form.querySelector("ds-input");
    await el.mounted;
    await el.updated;
    const field = el.shadowRoot.querySelector("input") as HTMLInputElement;
    expect(field.type).toBe("email");
    expect(field.getAttribute("inputmode")).toBe("email");
    expect(field.getAttribute("autocapitalize")).toBe("none");
    expect(field.getAttribute("autocomplete")).toBe("email");
    field.value = "no-es-un-correo";
    field.dispatchEvent(new Event("input", { bubbles: true, composed: true }));
    await el.updated;
    expect(el.validity.typeMismatch).toBe(true);
    expect(form.checkValidity()).toBe(false);
  });
});

describe("ds-input: textos del botón de contraseña", () => {
  test("por defecto en español; showPasswordLabel/hidePasswordLabel los cambian", async () => {
    const el: any = fixture(html`<${Input} type="password"></${Input}>`);
    await el.mounted;
    const toggle = () => el.shadowRoot.querySelector(".password-toggle") as HTMLButtonElement;
    expect(toggle().getAttribute("aria-label")).toBe("Mostrar contraseña");
    el.showPasswordLabel = "Show password";
    el.hidePasswordLabel = "Hide password";
    await el.updated;
    expect(toggle().getAttribute("aria-label")).toBe("Show password");
    toggle().click();
    await el.updated;
    expect(toggle().getAttribute("aria-label")).toBe("Hide password");
  });
});

describe("Input KM", () => {
  const box = (el: any) => el.shadowRoot.querySelector(".box") as HTMLElement;

  test("la caja: surface-raised, border-control, radio de control y 44 px de alto", async () => {
    const wrapper: any = fixture(
      html`<div style="--ds-color-surface-raised: rgb(1, 2, 3); --ds-color-border-control: rgb(4, 5, 6); --ds-radius-control: 999px; --ds-border-width: 2px"><${Input} label="Correo"></${Input}></div>`,
    );
    const el: any = wrapper.querySelector("ds-input");
    await el.mounted;
    const style = getComputedStyle(box(el));
    expect(style.backgroundColor).toBe("rgb(1, 2, 3)");
    expect(style.borderTopColor).toBe("rgb(4, 5, 6)");
    expect(style.borderTopWidth).toBe("2px");
    expect(style.borderTopLeftRadius).toBe("999px");
    expect(box(el).getBoundingClientRect().height).toBeGreaterThanOrEqual(44);
  });

  test("error colorea el borde y la ayuda con --ds-color-error", async () => {
    const wrapper: any = fixture(
      html`<div style="--ds-color-error: rgb(200, 0, 0); --ds-motion-fast: 0s"><${Input} state="error" helperText="Revisa el correo"></${Input}></div>`,
    );
    const el: any = wrapper.querySelector("ds-input");
    await el.mounted;
    await el.updated;
    expect(getComputedStyle(box(el)).borderTopColor).toBe("rgb(200, 0, 0)");
    expect(getComputedStyle(el.shadowRoot.getElementById("helper")).color).toBe("rgb(200, 0, 0)");
  });

  test("deshabilitado: surface-disabled en la caja", async () => {
    const wrapper: any = fixture(
      html`<div style="--ds-color-surface-disabled: rgb(9, 9, 9); --ds-motion-fast: 0s"><${Input} disabled></${Input}></div>`,
    );
    const el: any = wrapper.querySelector("ds-input");
    await el.mounted;
    await el.updated;
    expect(getComputedStyle(box(el)).backgroundColor).toBe("rgb(9, 9, 9)");
  });

  test("sin helperText no hay elemento de ayuda", async () => {
    const el: any = fixture(html`<${Input} label="Nombre"></${Input}>`);
    await el.mounted;
    expect(el.shadowRoot.getElementById("helper")).toBeNull();
  });
});
