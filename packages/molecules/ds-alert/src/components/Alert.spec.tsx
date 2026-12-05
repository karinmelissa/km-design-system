import { html } from "@karinmelissa/config/html";
import { fixture } from "@karinmelissa/config/test-dom";
import { Alert } from "../index";

describe("Alert test", () => {
  test("test alert created", async () => {
    const alert = await fixture(html`<${Alert}></${Alert}>`);
    await alert.mounted;
    expect(alert).to.have.property("type").to.be.equal("success");
    expect(alert).to.have.property("open").to.be.equal(true);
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

  test("test alert open props", async () => {
    const alert = await fixture(html`<${Alert} open />`);
    await alert.updated;

    expect(alert).to.have.property("open").to.be.equal(true);
    alert.open = false;
    await alert.updated;

    expect(alert).to.have.property("open").to.be.equal(false);
  });

  test("test alert CustomEvent", async () => {
    const open = true;
    const alert = await fixture(html`<${Alert} open="${open}" />`);
    await alert.mounted;
    alert.shadowRoot.querySelector("div").click();
    await alert.updated;
    expect(alert).to.have.property("open").to.equal(open);
  });

  test("test alert have prop title", async () => {
    const title = "Alerta Success";
    const alert = await fixture(html`<${Alert} title="${title}" />`);
    await alert.updated;
    await expect(alert).to.have.property("title").to.be.equal(title);
  });

  test("KM: icono | título y texto | cierre, en fila, con el radio de contenedor", async () => {
    const wrapper = await fixture(
      html`<div style="--ds-radius-container: 20px"><${Alert} title="Hecho" closeButton></${Alert}></div>`,
    );
    const alert = wrapper.querySelector("ds-alert");
    await alert.mounted;
    const box = alert.shadowRoot.querySelector(".alert-wrapper");
    const style = getComputedStyle(box);
    expect(style.display).to.be.equal("flex");
    expect(style.borderTopLeftRadius).to.be.equal("20px");
    const icon = alert.shadowRoot.querySelector(".title-icon").getBoundingClientRect();
    const title = alert.shadowRoot.querySelector(".title").getBoundingClientRect();
    const close = alert.shadowRoot.querySelector(".close-icon").getBoundingClientRect();
    expect(icon.right).toBeLessThanOrEqual(title.left);
    expect(title.right).toBeLessThanOrEqual(close.left);
    expect([close.width, close.height]).toEqual([44, 44]);
  });
  test("test alert handleClick props open change value true/false", async () => {
    const alert = await fixture(html`<${Alert} />`);
    await alert.mounted;
    alert.shadowRoot.querySelector("div").click();
    await alert.updated;
    expect(alert).to.have.property("open").to.be.equal(true);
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
      el.addEventListener("ds-close", () => (closed = true));
      close.click();
      await el.updated;
      expect(closed).toBe(true);
      expect(el.open).toBe(false);
    });

    test("no toca los botones del slot (state está obsoleto en 4.0)", async () => {
      const el = await fixture(html`<${Alert} type="error">
        <div slot="content-button"><button>Uno</button><button>Dos</button></div>
      </${Alert}>`);
      await el.mounted;
      await new Promise((r) => setTimeout(r, 0));
      await el.updated;
      for (const button of el.querySelectorAll("button"))
        expect(button.hasAttribute("state")).toBe(false);
    });
  });
  test("los colores salen de los roles: fondo {type}-subtle; borde, título e ícono {type}", async () => {
    const wrapper = await fixture(
      html`<div style="--ds-color-warning: rgb(1, 2, 3); --ds-color-warning-subtle: rgb(4, 5, 6)"><${Alert} type="warning" title="Aviso"></${Alert}></div>`,
    );
    const el = wrapper.querySelector("ds-alert");
    await el.mounted;
    const box = el.shadowRoot.querySelector(".alert-wrapper");
    expect(el.shadowRoot.querySelector("style")).toBeNull();
    expect(getComputedStyle(box).backgroundColor).toBe("rgb(4, 5, 6)");
    expect(getComputedStyle(box).borderTopColor).toBe("rgb(1, 2, 3)");
    expect(getComputedStyle(el.shadowRoot.querySelector(".title")).color).toBe("rgb(1, 2, 3)");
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
  test("cerrar emite solo ds-close y pone open en false (3.0 quitó CloseAlert)", async () => {
    const el: any = fixture(html`<${Alert} closeButton title="Hecho"></${Alert}>`);
    await el.mounted;
    await el.updated;
    const order: string[] = [];
    const on = (e: Event) => order.push(e.type);
    for (const t of ["ds-close", "CloseAlert"]) document.addEventListener(t, on);
    el.shadowRoot.querySelector("button.close-icon").click();
    await el.updated;
    for (const t of ["ds-close", "CloseAlert"]) document.removeEventListener(t, on);
    expect(order).toEqual(["ds-close"]);
    expect(el.open).toBe(false);
  });
});

describe("ds-alert botones de acción", () => {
  test("oculta con botones en content-button no falla y los muestra al abrirse", async () => {
    const el: any = fixture(html`<${Alert} type="error" open=${false}>
			<div slot="content-button"><button>Reintentar</button></div>
		</${Alert}>`);
    await el.mounted;
    await el.updated;
    expect(el.shadowRoot.querySelector(".alert-wrapper")).toBeNull();
    el.open = true;
    await el.updated;
    expect(el.shadowRoot.querySelector(".alert-wrapper")).not.toBeNull();
    expect(el.querySelector("button").hasAttribute("state")).toBe(false);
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
