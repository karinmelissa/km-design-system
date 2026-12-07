import { html } from "@karinmelissa/config/html";
import { fixture } from "@karinmelissa/config/test-dom";
import { describe, test, expect } from "vitest";
import { Badge } from "../index";

const base = (el: any) => el.shadowRoot.querySelector(".ds-badge") as HTMLElement;

describe("ds-badge", () => {
  test("props por defecto: variante neutral", async () => {
    const el: any = fixture(html`<${Badge}>Nuevo</${Badge}>`);
    await el.mounted;
    expect(el.variant).toBe("neutral");
    expect(el.shadowRoot.querySelector("slot")).not.toBeNull();
  });

  test("refleja variant y la actualiza", async () => {
    const el: any = fixture(html`<${Badge} variant="success">Publicado</${Badge}>`);
    await el.mounted;
    await el.updated;
    expect(el.getAttribute("variant")).toBe("success");
    el.variant = "cta-2";
    await el.updated;
    expect(el.getAttribute("variant")).toBe("cta-2");
  });

  test("las mayúsculas son solo visuales: el texto conserva su forma", async () => {
    const el: any = fixture(html`<${Badge}>Publicado</${Badge}>`);
    await el.mounted;
    expect(el.textContent).toBe("Publicado");
    expect(getComputedStyle(base(el)).textTransform).toBe("uppercase");
  });

  test("no es interactivo: sin rol ni tabindex", async () => {
    const el: any = fixture(html`<${Badge}>Edtech</${Badge}>`);
    await el.mounted;
    expect(el.hasAttribute("role")).toBe(false);
    expect(base(el).hasAttribute("tabindex")).toBe(false);
  });

  test("cargar el módulo dos veces no lanza error", async () => {
    // a new URL makes the browser run index.tsx again, with ds-badge already defined
    // (vi.resetModules alone does not re-run an ES module in browser mode)
    const again = "../index.tsx?twice";
    await expect(import(/* @vite-ignore */ again)).resolves.toBeDefined();
    expect(customElements.get("ds-badge")).toBe(Badge);
  });
});
