import { html } from "@karinmelissa/config/html";
import { fixture } from "@karinmelissa/config/test-dom";
import { describe, test, expect } from "vitest";
import { Avatar } from "../index";
import { initialsOf } from "./Avatar";

const q = (el: any, selector: string) => el.shadowRoot.querySelector(selector) as HTMLElement;
const img = (el: any) => q(el, '[role="img"]');
// a 1 x 1 transparent GIF, and an address that cannot load
const PHOTO = "data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==";
const BROKEN = "data:image/png;base64,bm90LWFuLWltYWdl";

const waitFor = async (check: () => boolean, el: any) => {
  for (let i = 0; i < 50 && !check(); i++) {
    await new Promise((r) => setTimeout(r, 20));
    await el.updated;
  }
};

describe("ds-avatar", () => {
  test("props por defecto", async () => {
    const el: any = fixture(html`<${Avatar}></${Avatar}>`);
    await el.mounted;
    expect(el.name).toBe("");
    expect(el.src).toBe("");
    expect(el.size).toBe("md");
    expect(el.status).toBe("");
    expect(el.availableLabel).toBe("disponible");
    expect(el.awayLabel).toBe("ausente");
  });

  test("iniciales de la primera y la última palabra", () => {
    expect(initialsOf("Ana Ruiz")).toBe("AR");
    expect(initialsOf("lucía gómez pérez")).toBe("LP");
    expect(initialsOf("  Karin  ")).toBe("K");
    expect(initialsOf("")).toBe("");
  });

  test("sin src muestra las iniciales; es una imagen con el nombre", async () => {
    const el: any = fixture(html`<${Avatar} name="Ana Ruiz"></${Avatar}>`);
    await el.mounted;
    expect(q(el, ".ds-avatar-initials").textContent).toBe("AR");
    expect(img(el).getAttribute("aria-label")).toBe("Ana Ruiz");
    expect(q(el, "img")).toBeNull();
  });

  test("con src muestra la foto con alt vacío", async () => {
    const el: any = fixture(html`<${Avatar} name="Ana Ruiz" src=${PHOTO}></${Avatar}>`);
    await el.mounted;
    const photo = q(el, "img") as HTMLImageElement;
    expect(photo.getAttribute("alt")).toBe("");
    expect(q(el, ".ds-avatar-initials")).toBeNull();
  });

  test("si la foto falla, iniciales; un src nuevo vuelve a intentarlo", async () => {
    const el: any = fixture(html`<${Avatar} name="Juan Pérez" src=${BROKEN}></${Avatar}>`);
    await el.mounted;
    await waitFor(() => q(el, ".ds-avatar-initials") !== null, el);
    expect(q(el, ".ds-avatar-initials").textContent).toBe("JP");
    el.src = PHOTO;
    await el.updated;
    await el.updated;
    expect(q(el, "img")).not.toBeNull();
  });

  test("el estado entra en el nombre accesible", async () => {
    const el: any = fixture(html`<${Avatar} name="Ana Ruiz" status="available"></${Avatar}>`);
    await el.mounted;
    expect(img(el).getAttribute("aria-label")).toBe("Ana Ruiz, disponible");
    expect(q(el, ".ds-avatar-status")).not.toBeNull();
    el.status = "away";
    el.awayLabel = "away";
    await el.updated;
    expect(img(el).getAttribute("aria-label")).toBe("Ana Ruiz, away");
    expect(el.getAttribute("status")).toBe("away");
  });

  test("tamaños 32, 48 y 72 px", async () => {
    for (const [size, px] of [
      ["sm", 32],
      ["md", 48],
      ["lg", 72],
    ] as const) {
      const el: any = fixture(html`<${Avatar} name="A" size=${size}></${Avatar}>`);
      await el.mounted;
      await el.updated;
      expect(img(el).getBoundingClientRect().width).toBe(px);
    }
  });

  test("cargar el módulo dos veces no lanza error", async () => {
    // a new URL makes the browser run index.tsx again, with ds-avatar already defined
    const again = "../index.tsx?twice";
    await expect(import(/* @vite-ignore */ again)).resolves.toBeDefined();
    expect(customElements.get("ds-avatar")).toBe(Avatar);
  });
});
