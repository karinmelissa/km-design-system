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
  it(" el evento custom 'ds-click' EXISTE en ds-chip  ", async () => {
    const component = await fixture(html`<${Chip} id="chipTest1">
      <span>label</span>
    </${Chip}>`);
    await component.mounted;
    // Get a reference to the button or element you want to click
    // Trigger a click event on the button
    component.shadowRoot.querySelector("button").click();
    await component.updated;
    expect(component).to.have.property("selected").to.equal(true);
  });
  it("Al ser click en el elemento ds-chip el evento custom 'ds-click' es disparado y la propiedad selected cambia true/false", async () => {
    const component = fixture(html`<${Chip} id="chipTest1">
      <span>label</span>
    </${Chip}>`);
    await component.mounted;
    // const listener = oneEvent(component, "click");
    component.shadowRoot.querySelector("button").click();
    // const selectedExpected = true;
    // const { detail } = await listener;
    await component.updated;

    expect(component).to.have.property("selected").to.equal(true);
  });
  //
  it("seleccionado muestra un check delante (KM) y ningún icono de cierre", async () => {
    const component: any = fixture(html`<${Chip} selected>
    <span>label</span>
  </${Chip}>`);
    await component.mounted;
    const check = component.shadowRoot.querySelector(".ds-chip-check");
    expect(check.name).toBe("check");
    expect(component.shadowRoot.querySelector('ds-icon[name="close"]')).toBeNull();
    component.selected = false;
    await component.updated;
    expect(component.shadowRoot.querySelector(".ds-chip-check")).toBeNull();
  });

  it("KM: texto mono del estilo label, 44 px de alto y relleno action al seleccionar", async () => {
    const wrapperEl: any = fixture(
      html`<div style="--ds-color-action: rgb(1, 2, 3); --ds-color-on-action: rgb(4, 5, 6); --ds-motion-fast: 0s"><${Chip} selected>Atomico</${Chip}></div>`,
    );
    const el: any = wrapperEl.querySelector("ds-chip");
    await el.mounted;
    const button = el.shadowRoot.querySelector("button");
    const style = getComputedStyle(button);
    expect(style.fontFamily).toContain("JetBrains Mono");
    expect(style.fontSize).toBe("13px");
    expect(style.backgroundColor).toBe("rgb(1, 2, 3)");
    expect(style.color).toBe("rgb(4, 5, 6)");
    expect(button.getBoundingClientRect().height).toBeGreaterThanOrEqual(44);
  });

  describe("accesibilidad", () => {
    const wrapper = (el) => el.shadowRoot.querySelector(".ds-chip-wrapper");

    it("es un <button type=button> nativo con aria-pressed según selected", async () => {
      const el = fixture(html`<${Chip}>label</${Chip}>`);
      await el.mounted;
      expect(wrapper(el).tagName).toBe("BUTTON");
      expect(wrapper(el).getAttribute("type")).toBe("button");
      expect(wrapper(el).getAttribute("aria-pressed")).toBe("false");
      el.selected = true;
      await el.updated;
      expect(wrapper(el).getAttribute("aria-pressed")).toBe("true");
    });

    it("no cambia ni recibe foco cuando está deshabilitado", async () => {
      const el = fixture(html`<${Chip} disabled>label</${Chip}>`);
      await el.mounted;
      wrapper(el).click();
      await el.updated;
      expect(el.selected).toBe(false);
      expect(wrapper(el).disabled).toBe(true);
    });

    it("usa el texto visible como nombre si no se define aria-label", async () => {
      const el = fixture(html`<${Chip}>label</${Chip}>`);
      await el.mounted;
      expect(wrapper(el).hasAttribute("aria-label")).toBe(false);
    });

    it("oculta el check a tecnologías asistivas: el estado lo dice aria-pressed", async () => {
      const el = fixture(html`<${Chip} selected>label</${Chip}>`);
      await el.mounted;
      expect(el.shadowRoot.querySelector(".ds-chip-check").getAttribute("aria-hidden")).toBe(
        "true",
      );
    });
  });
});

describe("ds-chip eventos 2.0", () => {
  it("emite solo ds-click con { selected } (3.0 quitó ClickChip)", async () => {
    const el: any = fixture(html`<${Chip}>Diseño</${Chip}>`);
    await el.mounted;
    const seen: [string, unknown][] = [];
    const on = (e: Event) => seen.push([e.type, (e as CustomEvent).detail]);
    for (const t of ["ds-click", "ClickChip"]) document.addEventListener(t, on);
    el.shadowRoot.querySelector("button").click();
    await el.updated;
    for (const t of ["ds-click", "ClickChip"]) document.removeEventListener(t, on);
    expect(seen).toEqual([["ds-click", { selected: true }]]);
  });

  it("deshabilitado no emite eventos", async () => {
    const el: any = fixture(html`<${Chip} disabled>Diseño</${Chip}>`);
    await el.mounted;
    let count = 0;
    el.addEventListener("ds-click", () => count++);
    el.shadowRoot.querySelector("button").click();
    await el.updated;
    expect(count).toBe(0);
    expect(el.selected).toBe(false);
  });
});

describe("ds-chip aria-description", () => {
  it("reenvía aria-description al botón interno y la quita con el atributo", async () => {
    const component: any = fixture(html`<${Chip}><span>Design</span></${Chip}>`);
    await component.mounted;
    const inner = component.shadowRoot.querySelector("button");
    expect(inner.hasAttribute("aria-description")).toBe(false);
    component.setAttribute("aria-description", "Filtra por diseño");
    await component.updated;
    expect(inner.getAttribute("aria-description")).toBe("Filtra por diseño");
    component.removeAttribute("aria-description");
    await component.updated;
    expect(inner.hasAttribute("aria-description")).toBe(false);
  });
});
