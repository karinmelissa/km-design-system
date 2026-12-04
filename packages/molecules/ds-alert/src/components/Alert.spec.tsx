import { html } from "@karinmelissa/config/html";
import { fixture } from "@karinmelissa/config/test-dom";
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

  test("el header aplica los estilos del shadow root (flex, space-between, ancho completo)", async () => {
    const alert = await fixture(html`<${Alert} />`);
    await alert.mounted;
    const header = alert.shadowRoot.querySelector(".header");
    expect(header).to.exist;
    const styles = getComputedStyle(header);
    expect(styles.getPropertyValue("display")).to.be.equal("flex");
    expect(styles.getPropertyValue("justify-content")).to.be.equal("space-between");
    // a real browser resolves width to px: the header fills its container's content box
    const parent = header.parentElement;
    const { paddingLeft, paddingRight } = getComputedStyle(parent);
    const contentWidth = parent.clientWidth - parseFloat(paddingLeft) - parseFloat(paddingRight);
    expect(header.getBoundingClientRect().width).to.be.closeTo(contentWidth, 1);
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
      for (const [type, role] of [
        ["error", "alert"],
        ["warning", "alert"],
        ["success", "status"],
        ["info", "status"],
      ]) {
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

  test("los colores salen de los roles: texto, fondo sutil e ícono del tipo", async () => {
    const el = await fixture(html`<${Alert} type="warning" title="Aviso"></${Alert}>`);
    await el.mounted;
    const css = el.shadowRoot.querySelector("style").textContent;
    expect(css).toContain("--ds-alert--font-color: var(--ds-color-text-primary, #292826)");
    expect(css).toContain("--ds-alert--background-color: var(--ds-color-warning-subtle,");
    expect(css).toContain("--ds-icon--start-color: var(--ds-color-warning,");
    expect(css).not.toMatch(/--ds-globals-color-/);
  });

  test("el ícono de estado es un ds-icon con el nombre del tipo y el color del rol", async () => {
    const el = await fixture(html`<${Alert} type="error" title="Error" closeButton></${Alert}>`);
    await el.mounted;
    el.style.setProperty("--ds-color-error", "rgb(1, 2, 3)");
    const status = el.shadowRoot.querySelector(".title-icon ds-icon");
    expect(status.name).toBe("error");
    expect(getComputedStyle(status).color).toBe("rgb(1, 2, 3)");
    expect(el.shadowRoot.querySelector("button.close-icon ds-icon").name).toBe("close");
  });
});

describe("ds-alert 2.0", () => {
  test("cerrar emite ds-close y después CloseAlert (deprecado)", async () => {
    const el: any = fixture(html`<${Alert} closeButton title="Hecho"></${Alert}>`);
    await el.mounted;
    await el.updated;
    const order: string[] = [];
    const on = (e: Event) => order.push(e.type);
    document.addEventListener("ds-close", on);
    document.addEventListener("CloseAlert", on);
    el.shadowRoot.querySelector("button.close-icon").click();
    await el.updated;
    document.removeEventListener("ds-close", on);
    document.removeEventListener("CloseAlert", on);
    expect(order).toEqual(["ds-close", "CloseAlert"]);
    expect(el.show).toBe(false);
  });
});

describe("ds-alert botones de acción", () => {
  test("oculta con botones en content-button no falla y los tiñe al mostrarse", async () => {
    const el: any = fixture(html`<${Alert} type="error" show=${false}>
			<div slot="content-button"><button>Reintentar</button></div>
		</${Alert}>`);
    await el.mounted;
    await el.updated;
    expect(el.shadowRoot.querySelector(".alert-wrapper")).toBeNull();
    el.show = true;
    await el.updated;
    await el.updated;
    expect(el.querySelector("button").getAttribute("state")).toBe("error");
  });
});

describe("Alert: closeLabel y type desconocido", () => {
  test("closeLabel cambia el nombre accesible del botón de cierre", async () => {
    const el: any = fixture(html`<${Alert} closeButton closeLabel="Dismiss alert"></${Alert}>`);
    await el.mounted;
    expect(el.closeLabel).toBe("Dismiss alert");
    expect(el.shadowRoot.querySelector("button.close-icon").getAttribute("aria-label")).toBe(
      "Dismiss alert",
    );
  });

  test("un type desconocido se muestra como info", async () => {
    const el: any = fixture(html`<${Alert} type="danger" title="Aviso"></${Alert}>`);
    await el.mounted;
    const root = el.shadowRoot;
    expect((root.querySelector(".title-icon ds-icon") as any).name).toBe("info");
    expect(root.querySelector(".alert-wrapper").getAttribute("role")).toBe("status");
  });
});
