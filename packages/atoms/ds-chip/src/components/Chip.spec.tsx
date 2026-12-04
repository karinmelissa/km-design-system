import { html } from "@karinmelissa/config/html";
import { fixture } from "@karinmelissa/config/test-dom";
import { Chip } from "../index";

describe("Test ds-chip ", () => {
  it("El elemento se renderiza correctamente y Las propiedades por defecto concuerdan con lo esperado", async () => {
    const component = fixture(html`<${Chip}> <span>label</span> </${Chip}>`);
    await component.mounted;
    expect(component.querySelector("span").textContent).to.be.equal("label");
    expect(component).to.have.property("selected").to.be.equal(false);
    expect(component).to.have.property("ariaLabel").to.be.equal("");
    expect(component).to.have.property("disabled").to.be.equal(false);
  });
  it("El elemento ds-chip se actualiza al cambiar la prop disabled ", async () => {
    let disabled = false;
    let component = await fixture(html`<${Chip} disabled="${disabled}">
      <span>label</span>
    </${Chip}>`);
    await component.mounted;
    expect(component).to.have.property("disabled").to.be.equal(false);
    disabled = true;
    component = await fixture(html`<${Chip} disabled="${disabled}">
      <span>label</span>
    </${Chip}>`);
    await component.updated;
    expect(component).to.have.property("disabled").to.be.equal(true);
  });
  //
  it("El elemento ds-chip se actualiza al cambiar la prop selected ", async () => {
    let selected = false;
    let component = await fixture(html`<${Chip} selected="${selected}">
      <span>label</span>
    </${Chip}>`);
    await component.mounted;
    expect(component).to.have.property("selected").to.be.equal(false);
    selected = true;
    component = await fixture(html`<${Chip} selected="${selected}">
      <span>label</span>
    </${Chip}>`);
    await component.updated;
    expect(component).to.have.property("selected").to.be.equal(true);
  });
  //
  it("El elemento ds-chip se actualiza al cambiar la prop ariaLabel ", async () => {
    let ariaLabel = "aria-label";
    let component = await fixture(html`<${Chip} aria-label="${ariaLabel}">
      <span>label</span>
    </${Chip}>`);
    await component.mounted;
    expect(component.ariaLabel).to.be.equal(ariaLabel);
    ariaLabel = "Chip label";
    component = await fixture(html`<${Chip} aria-label="${ariaLabel}">
      <span>label</span>
    </${Chip}>`);
    await component.updated;
    expect(component.ariaLabel).to.be.equal(ariaLabel);
  });
  it(" el evento custom 'ClickChip' EXISTE en ds-chip  ", async () => {
    const component = await fixture(html`<${Chip} id="chipTest1">
      <span>label</span>
    </${Chip}>`);
    await component.mounted;
    // Get a reference to the button or element you want to click
    // Trigger a click event on the button
    component.shadowRoot.querySelector("div").click();
    await component.updated;
    expect(component).to.have.property("selected").to.equal(true);
  });
  it("Al ser click en el elemento ds-chip el evento custom 'ClickChip' es disparado y la propiedad selected cambia true/false", async () => {
    const component = fixture(html`<${Chip} id="chipTest1">
      <span>label</span>
    </${Chip}>`);
    await component.mounted;
    // const listener = oneEvent(component, "click");
    component.shadowRoot.querySelector("div").click();
    // const selectedExpected = true;
    // const { detail } = await listener;
    await component.updated;

    expect(component).to.have.property("selected").to.equal(true);
  });
  //
  it("El elemento button en ds-chip no se visualiza (display:none) si el estado selected es false", async () => {
    let component = fixture(html`<${Chip} selected='${true}'>
    <span>label</span>
  </${Chip}>`);
    await component.mounted;
    const xButton = component.shadowRoot.querySelector(".ds-chip-x-button");
    expect(xButton).to.exist;
    expect(getComputedStyle(xButton).display).toBe("flex");
    component = fixture(html`<${Chip} selected='${false}'>
    <span>label</span>
  </${Chip}>`);
    await component.updated;
    expect(getComputedStyle(xButton).display).toBe("none");
  });

  describe("accesibilidad", () => {
    const wrapper = (el) => el.shadowRoot.querySelector(".ds-chip-wrapper");
    const key = (el, k) =>
      wrapper(el).dispatchEvent(new KeyboardEvent("keydown", { key: k, bubbles: true }));

    it("expone role=button con aria-pressed según selected", async () => {
      const el = fixture(html`<${Chip}>label</${Chip}>`);
      await el.mounted;
      expect(wrapper(el).getAttribute("role")).toBe("button");
      expect(wrapper(el).getAttribute("aria-pressed")).toBe("false");
      el.selected = true;
      await el.updated;
      expect(wrapper(el).getAttribute("aria-pressed")).toBe("true");
    });

    it("se activa con Enter y con Espacio", async () => {
      const el = fixture(html`<${Chip}>label</${Chip}>`);
      await el.mounted;
      key(el, "Enter");
      await el.updated;
      expect(el.selected).toBe(true);
      key(el, " ");
      await el.updated;
      expect(el.selected).toBe(false);
    });

    it("no cambia ni recibe foco cuando está deshabilitado", async () => {
      const el = fixture(html`<${Chip} disabled>label</${Chip}>`);
      await el.mounted;
      key(el, "Enter");
      wrapper(el).click();
      await el.updated;
      expect(el.selected).toBe(false);
      expect(wrapper(el).getAttribute("tabindex")).toBe("-1");
      expect(wrapper(el).getAttribute("aria-disabled")).toBe("true");
    });

    it("usa el texto visible como nombre si no se define aria-label", async () => {
      const el = fixture(html`<${Chip}>label</${Chip}>`);
      await el.mounted;
      expect(wrapper(el).hasAttribute("aria-label")).toBe(false);
    });

    it("oculta el ícono de cierre a tecnologías asistivas", async () => {
      const el = fixture(html`<${Chip} selected>label</${Chip}>`);
      await el.mounted;
      expect(el.shadowRoot.querySelector(".ds-chip-x-button").getAttribute("aria-hidden")).toBe(
        "true",
      );
    });
  });
});

describe("ds-chip eventos 2.0", () => {
  it("emite ds-click con { selected } y después ClickChip (deprecado) con el mismo detail", async () => {
    const el: any = fixture(html`<${Chip}>Diseño</${Chip}>`);
    await el.mounted;
    const order: string[] = [];
    const details: unknown[] = [];
    const onEvent = (e: Event) => {
      order.push(e.type);
      details.push((e as CustomEvent).detail);
    };
    document.addEventListener("ds-click", onEvent);
    document.addEventListener("ClickChip", onEvent);
    el.shadowRoot.querySelector('[role="button"]').click();
    await el.updated;
    document.removeEventListener("ds-click", onEvent);
    document.removeEventListener("ClickChip", onEvent);
    expect(order).toEqual(["ds-click", "ClickChip"]);
    expect(details).toEqual([{ selected: true }, { selected: true }]);
  });

  it("deshabilitado no emite eventos", async () => {
    const el: any = fixture(html`<${Chip} disabled>Diseño</${Chip}>`);
    await el.mounted;
    let count = 0;
    el.addEventListener("ds-click", () => count++);
    el.addEventListener("ClickChip", () => count++);
    el.shadowRoot.querySelector('[role="button"]').click();
    await el.updated;
    expect(count).toBe(0);
    expect(el.selected).toBe(false);
  });
});
