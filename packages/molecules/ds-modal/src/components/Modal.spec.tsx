import { html } from "@karinmelissa/config/html";
import { fixture } from "@karinmelissa/config/test-dom";
import { describe, test, expect } from "vitest";
import { Modal } from "../index";

const dialogOf = (el: any): HTMLDialogElement => el.shadowRoot.querySelector("dialog");

describe("ds-modal", () => {
  test("props por defecto: cerrado hasta que se pide abrir", async () => {
    const el: any = fixture(html`<${Modal}></${Modal}>`);
    await el.mounted;
    expect(el.title).toBe("");
    await el.updated;
    // without a title the dialog has no aria-labelledby pointing at an empty heading
    expect(dialogOf(el).hasAttribute("aria-labelledby")).toBe(false);
    expect(el.subtitle).toBe("");
    await el.updated;
    expect(el.open).toBe(false);
    expect(el.hasAttribute("open")).toBe(false);
    expect(dialogOf(el).open).toBe(false);
  });

  test("renderiza título, subtítulo y slots", async () => {
    const el: any = fixture(html`<${Modal} title="Eliminar archivo" subtitle="No se puede deshacer">
			<p>Contenido</p>
			<div slot="footer"><button>Aceptar</button></div>
		</${Modal}>`);
    await el.mounted;
    expect(el.shadowRoot.querySelector("#modal-title").textContent).toBe("Eliminar archivo");
    expect(el.shadowRoot.querySelector("#modal-subtitle").textContent).toBe("No se puede deshacer");
    expect(el.shadowRoot.querySelector('slot[name="footer"]')).not.toBeNull();
    expect(el.querySelector("p").textContent).toBe("Contenido");
  });

  describe("accesibilidad", () => {
    test("usa un <dialog> nativo nombrado por el título y descrito por el subtítulo", async () => {
      const el: any = fixture(html`<${Modal} title="Eliminar" subtitle="Detalle"></${Modal}>`);
      await el.mounted;
      const dialog = dialogOf(el);
      expect(dialog).not.toBeNull();
      expect(dialog.getAttribute("aria-labelledby")).toBe("modal-title");
      expect(dialog.getAttribute("aria-describedby")).toBe("modal-subtitle");
    });

    test("no declara aria-describedby sin subtítulo", async () => {
      const el: any = fixture(html`<${Modal}></${Modal}>`);
      await el.mounted;
      expect(dialogOf(el).hasAttribute("aria-describedby")).toBe(false);
    });

    test("el botón de cierre tiene nombre accesible", async () => {
      const el: any = fixture(html`<${Modal}></${Modal}>`);
      await el.mounted;
      const close = el.shadowRoot.querySelector("ds-button.modal__close");
      expect(close.getAttribute("aria-label")).toBe("Cerrar");
    });
  });

  describe("apertura y cierre", () => {
    test("el <dialog> sigue a la prop open", async () => {
      const el: any = fixture(html`<${Modal} open></${Modal}>`);
      await el.mounted;
      await el.updated;
      expect(dialogOf(el).open).toBe(true);
      el.open = false;
      await el.updated;
      expect(dialogOf(el).open).toBe(false);
      el.open = true;
      await el.updated;
      expect(dialogOf(el).open).toBe(true);
    });

    test("abre como diálogo modal real: top layer y foco dentro del diálogo", async () => {
      const el: any = fixture(html`<${Modal} open title="Eliminar"></${Modal}>`);
      await el.mounted;
      await el.updated;
      const dialog = dialogOf(el);
      // :modal only matches a dialog opened with showModal(), not the open attribute
      expect(dialog.matches(":modal")).toBe(true);
      expect(dialog.contains(el.shadowRoot.activeElement)).toBe(true);
      el.open = false;
      await el.updated;
    });

    test("el botón de cierre cierra, emite ds-close y llama a onClose", async () => {
      let calls = 0;
      let events = 0;
      const el: any = fixture(html`<${Modal} open></${Modal}>`);
      await el.mounted;
      // on* attributes in templates become event listeners, so the callback prop is set as a property
      el.onClose = () => calls++;
      await el.updated;
      el.addEventListener("ds-close", () => events++);
      el.shadowRoot.querySelector("ds-button.modal__close").click();
      await el.updated;
      expect(el.open).toBe(false);
      expect(dialogOf(el).open).toBe(false);
      expect(events).toBe(1);
      expect(calls).toBe(1);
    });

    test("Escape (evento cancel) cierra y mantiene open sincronizado", async () => {
      const el: any = fixture(html`<${Modal} open></${Modal}>`);
      await el.mounted;
      let events = 0;
      el.addEventListener("ds-close", () => events++);
      const cancel = new Event("cancel", { cancelable: true });
      dialogOf(el).dispatchEvent(cancel);
      await el.updated;
      expect(cancel.defaultPrevented).toBe(true);
      expect(el.open).toBe(false);
      expect(events).toBe(1);
    });
  });
});

describe("ds-modal 2.0", () => {
  test("cerrar emite solo ds-close (3.0 quitó CloseModal)", async () => {
    const el: any = fixture(html`<${Modal} open></${Modal}>`);
    await el.mounted;
    await el.updated;
    const order: string[] = [];
    const on = (e: Event) => order.push(e.type);
    for (const t of ["ds-close", "CloseModal"]) document.addEventListener(t, on);
    el.shadowRoot.querySelector("dialog").dispatchEvent(new Event("cancel", { cancelable: true }));
    await el.updated;
    for (const t of ["ds-close", "CloseModal"]) document.removeEventListener(t, on);
    expect(order).toEqual(["ds-close"]);
    expect(el.open).toBe(false);
  });
});

describe("Modal: closeLabel", () => {
  test("closeLabel cambia el nombre accesible del botón de cierre", async () => {
    const el: any = fixture(html`<${Modal} open closeLabel="Close dialog"></${Modal}>`);
    await el.mounted;
    expect(el.closeLabel).toBe("Close dialog");
    expect(el.shadowRoot.querySelector("ds-button.modal__close").getAttribute("aria-label")).toBe(
      "Close dialog",
    );
  });
});
