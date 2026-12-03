import { html } from "atomico";
import { fixture } from "atomico/test-dom";
import { Alert } from "../index";

describe("Alert test", () => {
  test("test alert created", async () => {
    const alert = await fixture(html`<${Alert}></${Alert}>`);
    await alert.mounted;
    expect(alert).to.have.property("type").to.be.equal("success");
    expect(alert).to.have.property("show").to.be.equal(true);
    expect(alert).to.have.property("title").to.be.equal("");
    expect(alert).to.have.property("closeButton").to.be.equal(false);
  });

  test("test alert component updated type props", async () => {
    const alert = await fixture(html`<${Alert} type="success" />`);
    await alert.updated;

    expect(alert).to.have.property("type").to.be.equal("success");
    alert.type = "info";
    await alert.updated;

    expect(alert).to.have.property("type").to.be.equal("info");
    alert.type = "error";
    await alert.updated;

    expect(alert).to.have.property("type").to.be.equal("error");
    alert.type = "warning";
    await alert.updated;

    expect(alert).to.have.property("type").to.be.equal("warning");
  });

  test("test alert show props", async () => {
    const alert = await fixture(html`<${Alert} show />`);
    await alert.updated;

    expect(alert).to.have.property("show").to.be.equal(true);
    alert.show = false;
    await alert.updated;

    expect(alert).to.have.property("show").to.be.equal(false);
  });

  test("test alert CustomEvent", async () => {
    const show = true;
    const alert = await fixture(html`<${Alert} show="${show}" />`);
    await alert.mounted;
    alert.shadowRoot.querySelector("div").click();
    await alert.updated;
    expect(alert).to.have.property("show").to.equal(show);
  });

  test("test alert have prop title", async () => {
    const title = "Alerta Success";
    const alert = await fixture(html`<${Alert} title="${title}" />`);
    await alert.updated;
    await expect(alert).to.have.property("title").to.be.equal(title);
  });

  test("test alert header css class", async () => {
    const alert = await fixture(html`<${Alert} />`);
    await alert.mounted;
    const parentComponent = alert.shadowRoot.querySelector(".alert-wrapper");
    const component = alert.shadowRoot.querySelector(".header");
    expect(component).to.exist;
    const styles = getComputedStyle(component);
    console.log(styles.justifyContent)
    const widt_property = styles.getPropertyValue("width") == parentComponent.clientWidth + 'px' ? '100%' : styles.getPropertyValue("width");
    const content_property = styles.getPropertyValue('justify-content');
    expect(content_property).to.be.equal('');
    expect(widt_property).to.be.equal('');
  });

  test("test alert handleClick props show change value true/false", async () => {
    const alert = await fixture(html`<${Alert} />`);
    await alert.mounted;
    alert.shadowRoot.querySelector("div").click();
    await alert.updated;
    expect(alert).to.have.property("show").to.be.equal(true);
  });

  describe("accesibilidad", () => {
    test("las alertas de error y advertencia usan role=alert; las demás role=status", async () => {
      for (const [type, role] of [["error", "alert"], ["warning", "alert"], ["success", "status"], ["info", "status"]]) {
        const el = await fixture(html`<${Alert} type="${type}" title="Aviso"></${Alert}>`);
        await el.mounted;
        expect(el.shadowRoot.querySelector(".alert-wrapper").getAttribute("role")).toBe(role);
      }
    });

    test("el botón de cierre es un <button> con nombre y cierra la alerta", async () => {
      const el = await fixture(html`<${Alert} closeButton="${true}" title="Aviso"></${Alert}>`);
      await el.mounted;
      const close = el.shadowRoot.querySelector("button.close-icon");
      expect(close).not.toBeNull();
      expect(close.getAttribute("aria-label")).toBe("Cerrar alerta");
      let closed = false;
      el.addEventListener("CloseAlert", () => (closed = true));
      close.click();
      await el.updated;
      expect(closed).toBe(true);
      expect(el.show).toBe(false);
    });

    test("tolera botones del slot sin atributo variant y aplica el estado a todos", async () => {
      const el = await fixture(html`<${Alert} type="error">
        <div slot="content-button"><button>Uno</button><button variant="ghost">Dos</button><button>Tres</button><button>Cuatro</button></div>
      </${Alert}>`);
      await el.mounted;
      // useSlot picks up slotted nodes on "slotchange", which fires asynchronously
      await new Promise((r) => setTimeout(r, 0));
      await el.updated;
      const buttons = el.querySelectorAll("button");
      expect(buttons[0].getAttribute("state")).toBe("error");
      expect(buttons[1].hasAttribute("state")).toBe(false);
      expect(buttons[3].getAttribute("state")).toBe("error");
    });
  });

  test("el texto usa un neutro oscuro (contraste sobre los fondos pastel)", async () => {
    const el = await fixture(html`<${Alert} title="Aviso"></${Alert}>`);
    await el.mounted;
    const css = el.shadowRoot.querySelector("style").textContent;
    expect(css).toContain("--ds-alert--font-color:var(--ds-globals-color-neutrals-100)");
  });
});
