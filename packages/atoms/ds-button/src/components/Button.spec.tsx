import { describe, it, expect } from "vitest";
import { html } from "@karinmelissa/config/html";
import { fixture } from "@karinmelissa/config/test-dom";
import { Button } from "../index";

type ButtonElement = InstanceType<typeof Button>;

async function render(template: ReturnType<typeof html>) {
  const el = fixture<ButtonElement>(template);
  // no transitions: computed colours change at once when a token changes
  el.style.setProperty("--ds-motion-fast", "0s");
  await el.mounted;
  await el.updated;
  return { el, inner: el.shadowRoot!.querySelector("button")! };
}

describe("ds-button", () => {
  it("renderiza el contenido del slot", async () => {
    const { el } = await render(html`<${Button}>Click me</${Button}>`);
    expect(el.textContent).toContain("Click me");
  });

  it("refleja la prop 'variant'", async () => {
    const { el } = await render(html`<${Button} variant="secondary">Label</${Button}>`);
    expect(el.getAttribute("variant")).toBe("secondary");
  });

  it("refleja 'disabled' y deshabilita el botón interno", async () => {
    const { el, inner } = await render(html`<${Button} disabled>Label</${Button}>`);
    expect(el.hasAttribute("disabled")).toBe(true);
    expect(inner.disabled).toBe(true);
  });

  it("cambia el tamaño según la prop 'size'", async () => {
    const { el, inner } = await render(html`<${Button} size="lg">Label</${Button}>`);
    expect(el.getAttribute("size")).toBe("lg");
    expect(inner.className).toContain("button-size__lg");
  });

  it("actualiza el botón interno al cambiar una prop", async () => {
    const { el, inner } = await render(html`<${Button}>Label</${Button}>`);
    el.disabled = true;
    await el.updated;
    expect(inner.disabled).toBe(true);
  });

  it("reenvía aria-label al botón interno (botones solo-icono)", async () => {
    const { inner } = await render(html`<${Button} icon aria-label="Cerrar"></${Button}>`);
    expect(inner.getAttribute("aria-label")).toBe("Cerrar");
  });

  it("reenvía aria-description al botón interno y la quita con el atributo", async () => {
    const { el, inner } = await render(html`<${Button}>Label</${Button}>`);
    expect(inner.hasAttribute("aria-description")).toBe(false);
    el.setAttribute("aria-description", "Abre GitHub en otra pestaña");
    await el.updated;
    expect(inner.getAttribute("aria-description")).toBe("Abre GitHub en otra pestaña");
    el.removeAttribute("aria-description");
    await el.updated;
    expect(inner.hasAttribute("aria-description")).toBe(false);
  });

  it("con href reenvía aria-description al enlace", async () => {
    const { el } = await render(
      html`<${Button} href="/docs" aria-description="Documentación">Docs</${Button}>`,
    );
    expect(el.shadowRoot!.querySelector("a")?.getAttribute("aria-description")).toBe(
      "Documentación",
    );
  });

  it("no agrega aria-label vacío cuando no se define", async () => {
    const { inner } = await render(html`<${Button}>Label</${Button}>`);
    expect(inner.hasAttribute("aria-label")).toBe(false);
  });

  it("marca aria-busy y deshabilita mientras carga", async () => {
    const { inner } = await render(html`<${Button} loading>Label</${Button}>`);
    expect(inner.getAttribute("aria-busy")).toBe("true");
    expect(inner.disabled).toBe(true);
  });

  it("con href renderiza un enlace", async () => {
    const { el } = await render(html`<${Button} href="/docs">Docs</${Button}>`);
    expect(el.shadowRoot!.querySelector("a")?.getAttribute("href")).toBe("/docs");
  });

  it("cargar el módulo dos veces no lanza error (doble registro del custom element)", async () => {
    // a new URL makes the browser run index.tsx again, with ds-button already defined
    // (vi.resetModules alone does not re-run an ES module in browser mode)
    const again = "../index.tsx?twice";
    await expect(import(/* @vite-ignore */ again)).resolves.toBeDefined();
    expect(customElements.get("ds-button")).toBe(Button);
  });
});

describe("ds-button KM: variantes, tamaños y estilos estáticos", () => {
  const bg = (el: Element) => getComputedStyle(el).backgroundColor;

  it("el primario sigue a --ds-color-action (fallback Terminal #17181C)", async () => {
    const { el, inner } = await render(html`<${Button}>Guardar</${Button}>`);
    expect(bg(inner)).toBe("rgb(23, 24, 28)");
    expect(getComputedStyle(inner).color).toBe("rgb(243, 239, 231)");
    el.style.setProperty("--ds-color-action", "rgb(1, 2, 3)");
    expect(bg(inner)).toBe("rgb(1, 2, 3)");
  });

  it("las variantes cta-1…3 leen --ds-color-cta-N y --ds-color-on-cta-N", async () => {
    for (const n of [1, 2, 3]) {
      const { el, inner } = await render(html`<${Button} variant=${`cta-${n}`}>CTA</${Button}>`);
      el.style.setProperty(`--ds-color-cta-${n}`, `rgb(${n}, 0, 0)`);
      el.style.setProperty(`--ds-color-on-cta-${n}`, `rgb(0, ${n}, 0)`);
      expect(bg(inner)).toBe(`rgb(${n}, 0, 0)`);
      expect(getComputedStyle(inner).color).toBe(`rgb(0, ${n}, 0)`);
    }
  });

  it("secundario: transparente con borde --ds-color-border y texto text-primary", async () => {
    const { el, inner } = await render(html`<${Button} variant="secondary">Contacto</${Button}>`);
    el.style.setProperty("--ds-color-border", "rgb(4, 5, 6)");
    el.style.setProperty("--ds-border-width", "2px");
    const style = getComputedStyle(inner);
    expect(style.backgroundColor).toBe("rgba(0, 0, 0, 0)");
    expect(style.borderTopColor).toBe("rgb(4, 5, 6)");
    expect(style.borderTopWidth).toBe("2px");
    expect(style.color).toBe("rgb(23, 24, 28)");
  });

  it("terciario: subrayado del grosor de borde", async () => {
    const { el } = await render(html`<${Button} variant="tertiary">Leer más</${Button}>`);
    const label = el.shadowRoot!.querySelector(".label")!;
    expect(getComputedStyle(label).textDecorationLine).toBe("underline");
  });

  it("deshabilitado: surface-disabled y text-disabled en cualquier variante", async () => {
    const { el, inner } = await render(
      html`<${Button} variant="cta-2" disabled>Reservar</${Button}>`,
    );
    el.style.setProperty("--ds-color-surface-disabled", "rgb(7, 7, 7)");
    el.style.setProperty("--ds-color-text-disabled", "rgb(8, 8, 8)");
    expect(bg(inner)).toBe("rgb(7, 7, 7)");
    expect(getComputedStyle(inner).color).toBe("rgb(8, 8, 8)");
  });

  it("el radio sale de --ds-radius-control", async () => {
    const { el, inner } = await render(html`<${Button}>Ver trabajo</${Button}>`);
    expect(getComputedStyle(inner).borderTopLeftRadius).toBe("0px");
    el.style.setProperty("--ds-radius-control", "999px");
    expect(getComputedStyle(inner).borderTopLeftRadius).toBe("999px");
  });

  it("todos los tamaños miden al menos 44 px; solo icono es 44 x 44", async () => {
    for (const size of ["sm", "md", "lg"]) {
      const { inner } = await render(html`<${Button} size=${size}>Texto</${Button}>`);
      expect(inner.getBoundingClientRect().height).toBeGreaterThanOrEqual(44);
    }
    const { inner } = await render(html`<${Button} icon size="sm" ariaLabel="Cerrar"></${Button}>`);
    const box = inner.getBoundingClientRect();
    expect([box.width, box.height]).toEqual([44, 44]);
  });

  it("tamaños de letra de KM: sm 14 px, md 17 px, lg 19 px", async () => {
    const px = async (size: string) =>
      getComputedStyle((await render(html`<${Button} size=${size}>A</${Button}>`)).inner).fontSize;
    expect(await px("sm")).toBe("14px");
    expect(await px("md")).toBe("17px");
    expect(await px("lg")).toBe("19px");
  });

  it("no renderiza <style> por render: cambiar la variante no añade estilos", async () => {
    const { el, inner } = await render(html`<${Button}>A</${Button}>`);
    expect(el.shadowRoot!.querySelector("style")).toBeNull();
    el.variant = "cta-3";
    await el.updated;
    el.style.setProperty("--ds-color-cta-3", "rgb(9, 9, 9)");
    expect(el.shadowRoot!.querySelector("style")).toBeNull();
    expect(bg(inner)).toBe("rgb(9, 9, 9)");
  });

  it("state (obsoleto) sigue pintando con los roles de feedback", async () => {
    const { inner } = await render(html`<${Button} state="error">Borrar</${Button}>`);
    expect(bg(inner)).toBe("rgb(156, 59, 38)"); // Terminal #9C3B26
    expect(getComputedStyle(inner).color).toBe("rgb(243, 239, 231)");
    const secondary = await render(
      html`<${Button} state="error" variant="secondary">Borrar</${Button}>`,
    );
    expect(getComputedStyle(secondary.inner).color).toBe("rgb(156, 59, 38)");
    expect(getComputedStyle(secondary.inner).borderTopColor).toBe("rgb(156, 59, 38)");
  });

  it("las custom properties públicas se pueden sobrescribir en el elemento", async () => {
    const { el, inner } = await render(html`<${Button}>A</${Button}>`);
    el.style.setProperty("--ds-button--background", "rgb(11, 12, 13)");
    expect(bg(inner)).toBe("rgb(11, 12, 13)");
  });
});

describe("ds-button en formularios", () => {
  type Ctx = {
    form: HTMLFormElement;
    el: ButtonElement;
    inner: HTMLButtonElement;
    submits: number;
  };

  async function inForm(template: ReturnType<typeof html>): Promise<Ctx> {
    const form = fixture<HTMLFormElement>(template);
    const el = form.querySelector("ds-button") as ButtonElement;
    await el.mounted;
    await el.updated;
    const ctx = { form, el, inner: el.shadowRoot!.querySelector("button")!, submits: 0 };
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      ctx.submits++;
    });
    return ctx;
  }

  it("type refleja y por defecto es button: no envía el formulario", async () => {
    const ctx = await inForm(html`<form><${Button}>Guardar</${Button}></form>`);
    expect(ctx.el.getAttribute("type")).toBe("button");
    ctx.inner.click();
    expect(ctx.submits).toBe(0);
  });

  it("type=submit envía el formulario con sus campos", async () => {
    const ctx = await inForm(
      html`<form><input name="email" value="a@b.c" /><${Button} type="submit">Enviar</${Button}></form>`,
    );
    let data: FormData | null = null;
    ctx.form.addEventListener("submit", () => (data = new FormData(ctx.form)));
    ctx.inner.click();
    expect(ctx.submits).toBe(1);
    expect(data!.get("email")).toBe("a@b.c");
  });

  it("type=submit no envía si la validación falla", async () => {
    const ctx = await inForm(
      html`<form><input name="q" required /><${Button} type="submit">Enviar</${Button}></form>`,
    );
    ctx.inner.click();
    expect(ctx.submits).toBe(0);
  });

  it("type=reset reinicia el formulario", async () => {
    const ctx = await inForm(
      html`<form><input name="q" value="inicial" /><${Button} type="reset">Limpiar</${Button}></form>`,
    );
    const input = ctx.form.querySelector("input")!;
    input.defaultValue = "inicial";
    input.value = "cambiado";
    ctx.inner.click();
    expect(input.value).toBe("inicial");
  });

  it("con form=<id> envía un formulario que no lo contiene", async () => {
    const root = fixture<HTMLDivElement>(
      html`<div><form id="f-ext"></form><${Button} type="submit" form="f-ext">Enviar</${Button}></div>`,
    );
    const el = root.querySelector("ds-button") as ButtonElement;
    await el.mounted;
    let submits = 0;
    root.querySelector("form")!.addEventListener("submit", (e) => {
      e.preventDefault();
      submits++;
    });
    el.shadowRoot!.querySelector("button")!.click();
    expect(submits).toBe(1);
  });

  it("deshabilitado o cargando no envía", async () => {
    for (const attrs of ["disabled", "loading"]) {
      const ctx = await inForm(
        attrs === "disabled"
          ? html`<form><${Button} type="submit" disabled>Enviar</${Button}></form>`
          : html`<form><${Button} type="submit" loading>Enviar</${Button}></form>`,
      );
      ctx.inner.click();
      expect(ctx.submits).toBe(0);
    }
  });

  it("un fieldset deshabilitado deshabilita el botón sin cambiar su prop", async () => {
    const form = fixture<HTMLFormElement>(
      html`<form><fieldset><${Button} type="submit">Enviar</${Button}></fieldset></form>`,
    );
    const el = form.querySelector("ds-button") as ButtonElement;
    await el.mounted;
    form.querySelector("fieldset")!.disabled = true;
    await el.updated;
    await el.updated;
    expect(el.shadowRoot!.querySelector("button")!.disabled).toBe(true);
    expect(el.disabled).toBe(false);
  });
});

describe("ds-button: enlace deshabilitado y nombre durante la carga", () => {
  it("con href y disabled el enlace no tiene href, no es tabulable y anuncia aria-disabled", async () => {
    const el = fixture<ButtonElement>(html`<${Button} href="/next" disabled>Siguiente</${Button}>`);
    await el.mounted;
    const a = el.shadowRoot!.querySelector("a")!;
    expect(a.hasAttribute("href")).toBe(false);
    expect(a.getAttribute("role")).toBe("link");
    expect(a.getAttribute("aria-disabled")).toBe("true");
    expect(a.getAttribute("tabindex")).toBe("-1");
  });

  it("con href y loading tampoco navega; al terminar recupera el href", async () => {
    const el = fixture<ButtonElement>(html`<${Button} href="/next" loading>Siguiente</${Button}>`);
    await el.mounted;
    expect(el.shadowRoot!.querySelector("a")!.hasAttribute("href")).toBe(false);
    el.loading = false;
    await el.updated;
    const a = el.shadowRoot!.querySelector("a")!;
    expect(a.getAttribute("href")).toBe("/next");
    expect(a.hasAttribute("aria-disabled")).toBe(false);
  });

  it("cargando conserva la etiqueta (oculta a la vista) y oculta el spinner a la tecnología de apoyo", async () => {
    const el = fixture<ButtonElement>(html`<${Button} loading>Guardar</${Button}>`);
    await el.mounted;
    const root = el.shadowRoot!;
    const label = root.querySelector(".label") as HTMLElement;
    expect(label.querySelector("slot")).not.toBeNull();
    expect(el.textContent).toBe("Guardar");
    expect(label.getBoundingClientRect().width).toBeLessThanOrEqual(1);
    expect(root.querySelector(".spinner")!.getAttribute("aria-hidden")).toBe("true");
  });
});
