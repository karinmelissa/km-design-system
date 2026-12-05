import { html } from "@karinmelissa/config/html";
import { fixture } from "@karinmelissa/config/test-dom";
import { describe, test, expect, vi, afterEach } from "vitest";
import { Select } from "../index";

type Option = { value: string; label: string; selected?: boolean };

const fruits: Option[] = [
  { value: "apple", label: "Manzana" },
  { value: "pear", label: "Pera" },
  { value: "plum", label: "Ciruela" },
];

const numbers: Option[] = Array.from({ length: 20 }, (_, i) => ({
  value: String(i),
  label: String(i),
}));

async function render(template: unknown): Promise<any> {
  const el: any = fixture(template as any);
  await el.mounted;
  await el.updated;
  return el;
}

const inputOf = (el: any): HTMLInputElement => el.shadowRoot.querySelector("input");
const listOf = (el: any): HTMLUListElement => el.shadowRoot.querySelector("ul");
const optionsOf = (el: any): HTMLElement[] => [
  ...el.shadowRoot.querySelectorAll("ds-select-option"),
];

async function key(el: any, name: string): Promise<KeyboardEvent> {
  const event = new KeyboardEvent("keydown", { key: name, bubbles: true, cancelable: true });
  inputOf(el).dispatchEvent(event);
  await el.updated;
  return event;
}

/** Types like a user: `beforeinput` (cancellable) and then `input`. */
async function type(el: any, text: string): Promise<void> {
  const input = inputOf(el);
  for (const ch of text) {
    const before = new InputEvent("beforeinput", {
      data: ch,
      inputType: "insertText",
      bubbles: true,
      cancelable: true,
    });
    input.dispatchEvent(before);
    if (before.defaultPrevented) continue;
    input.value += ch;
    input.dispatchEvent(
      new InputEvent("input", { data: ch, inputType: "insertText", bubbles: true }),
    );
    await el.updated;
  }
}

function record(el: any, name: string): CustomEvent[] {
  const events: CustomEvent[] = [];
  el.addEventListener(name, (e: CustomEvent) => events.push(e));
  return events;
}

afterEach(() => {
  vi.restoreAllMocks();
});

describe("ds-select", () => {
  describe("props", () => {
    test("valores por defecto", async () => {
      const el = await render(html`<${Select}></${Select}>`);
      expect(el.required).toBe(false);
      expect(el.isOpen).toBe(false);
      expect(el.state).toBe("default");
      expect(el.variant).toBe("string");
      expect(el.isFilterable).toBe(false);
      expect(el.ariaLabel).toBe("");
      expect(el.disabled).toBe(false);
      expect(el.options).toEqual([]);
      expect(el.placeholder).toBe("");
      expect(el.value).toBe("");
      expect(el.helperText).toBe("");
    });

    test("reflejan sus atributos", async () => {
      const el = await render(
        html`<${Select} required state="error" disabled isFilterable variant="number"></${Select}>`,
      );
      expect(el.hasAttribute("required")).toBe(true);
      expect(el.getAttribute("state")).toBe("error");
      expect(el.hasAttribute("disabled")).toBe(true);
      expect(el.getAttribute("variant")).toBe("number");
      el.value = "pear";
      await el.updated;
      expect(el.getAttribute("value")).toBe("pear");
    });

    test("renderiza label y helperText", async () => {
      const el = await render(html`<${Select} label="Fruta" helperText="Elige una"></${Select}>`);
      expect(el.shadowRoot.querySelector("label").textContent).toBe("Fruta");
      expect(el.shadowRoot.querySelector(".helper-text").textContent).toBe("Elige una");
      expect(inputOf(el).getAttribute("aria-describedby")).toBe("select-helper");
    });

    test("muestra el placeholder sin selección y la etiqueta de la opción elegida", async () => {
      const el = await render(html`<${Select} options=${fruits} placeholder="Elige"></${Select}>`);
      expect(inputOf(el).value).toBe("Elige");
      el.value = "pear";
      await el.updated;
      expect(inputOf(el).value).toBe("Pera");
      expect(inputOf(el).classList.contains("has-value")).toBe(true);
    });
  });

  describe("selección", () => {
    test("elegir una opción cambia value, emite ds-change con detail y mantiene el placeholder", async () => {
      const el = await render(html`<${Select} options=${fruits} placeholder="Elige"></${Select}>`);
      const changes = record(el, "ds-change");
      inputOf(el).click();
      await el.updated;
      expect(el.isOpen).toBe(true);
      optionsOf(el)[1].click();
      await el.updated;
      expect(el.value).toBe("pear");
      expect(el.placeholder).toBe("Elige");
      expect(el.isOpen).toBe(false);
      expect(changes).toHaveLength(1);
      expect(changes[0].detail).toEqual({ value: "pear", label: "Pera" });
    });

    test("elegir la opción ya elegida no emite ds-change", async () => {
      const el = await render(html`<${Select} options=${fruits} value="pear"></${Select}>`);
      const changes = record(el, "ds-change");
      inputOf(el).click();
      await el.updated;
      optionsOf(el)[1].click();
      await el.updated;
      expect(el.value).toBe("pear");
      expect(changes).toHaveLength(0);
    });

    test("ni value externo ni options[].selected emiten eventos al montar", async () => {
      const changes: Event[] = [];
      const searches: Event[] = [];
      const onChange = (e: Event) => changes.push(e);
      const onSearch = (e: Event) => searches.push(e);
      document.addEventListener("ds-change", onChange);
      document.addEventListener("ds-search", onSearch);
      const withSelected = fruits.map((o) => ({ ...o, selected: o.value === "plum" }));
      const el = await render(html`<${Select} options=${withSelected} isFilterable></${Select}>`);
      expect(el.value).toBe("plum");
      el.value = "apple";
      await el.updated;
      expect(inputOf(el).placeholder).toBe("Manzana");
      document.removeEventListener("ds-change", onChange);
      document.removeEventListener("ds-search", onSearch);
      expect(changes).toHaveLength(0);
      expect(searches).toHaveLength(0);
    });

    test("ds-select-option no emite ds-option-click al montar", async () => {
      const clicks: Event[] = [];
      const onClick = (e: Event) => clicks.push(e);
      document.addEventListener("ds-option-click", onClick);
      const el = await render(
        html`<${Select} options=${fruits.map((o) => ({ ...o, selected: true }))}></${Select}>`,
      );
      document.removeEventListener("ds-option-click", onClick);
      expect(el.value).toBe("apple");
      expect(clicks).toHaveLength(0);
    });

    test("marca aria-selected solo en la opción elegida", async () => {
      const el = await render(html`<${Select} options=${fruits} value="plum"></${Select}>`);
      expect(optionsOf(el).map((o) => o.getAttribute("aria-selected"))).toEqual([
        "false",
        "false",
        "true",
      ]);
    });

    test("disabled no abre la lista", async () => {
      const el = await render(html`<${Select} options=${fruits} disabled></${Select}>`);
      el.shadowRoot
        .querySelector("ds-icon.icon")
        .dispatchEvent(new MouseEvent("click", { bubbles: true }));
      await key(el, "ArrowDown");
      expect(el.isOpen).toBe(false);
    });

    test("el chevron es un ds-icon decorativo que gira al abrir", async () => {
      const el = await render(html`<${Select} options=${fruits}></${Select}>`);
      const icon = el.shadowRoot.querySelector("ds-icon.icon");
      expect(icon.getAttribute("name")).toBe("chevron-down");
      await icon.updated;
      expect(icon.shadowRoot.querySelector("svg").getAttribute("aria-hidden")).toBe("true");
      icon.dispatchEvent(new MouseEvent("click", { bubbles: true }));
      await el.updated;
      expect(el.isOpen).toBe(true);
      expect(icon.getAttribute("style")).toContain("rotate(180deg)");
    });
  });

  describe("teclado (patrón combobox APG)", () => {
    test("ArrowDown abre, mueve la opción activa y Enter la elige", async () => {
      const el = await render(html`<${Select} options=${fruits}></${Select}>`);
      const changes = record(el, "ds-change");
      const input = inputOf(el);
      const down = await key(el, "ArrowDown");
      expect(down.defaultPrevented).toBe(true);
      expect(el.isOpen).toBe(true);
      expect(input.getAttribute("aria-expanded")).toBe("true");
      expect(input.getAttribute("aria-activedescendant")).toBe("ds-select-option-0");
      await key(el, "ArrowDown");
      expect(input.getAttribute("aria-activedescendant")).toBe("ds-select-option-1");
      expect(optionsOf(el)[1].hasAttribute("active")).toBe(true);
      await key(el, "ArrowDown");
      await key(el, "ArrowDown");
      expect(input.getAttribute("aria-activedescendant")).toBe("ds-select-option-2");
      await key(el, "ArrowUp");
      await key(el, "Enter");
      expect(el.value).toBe("pear");
      expect(el.isOpen).toBe(false);
      expect(input.hasAttribute("aria-activedescendant")).toBe(false);
      expect(changes[0].detail).toEqual({ value: "pear", label: "Pera" });
    });

    test("ArrowUp con la lista cerrada abre en la última opción; Home y End saltan", async () => {
      const el = await render(html`<${Select} options=${fruits}></${Select}>`);
      const input = inputOf(el);
      await key(el, "ArrowUp");
      expect(input.getAttribute("aria-activedescendant")).toBe("ds-select-option-2");
      await key(el, "Home");
      expect(input.getAttribute("aria-activedescendant")).toBe("ds-select-option-0");
      await key(el, "End");
      expect(input.getAttribute("aria-activedescendant")).toBe("ds-select-option-2");
    });

    test("al abrir, la opción activa es la elegida", async () => {
      const el = await render(html`<${Select} options=${fruits} value="plum"></${Select}>`);
      await key(el, "Enter");
      expect(el.isOpen).toBe(true);
      expect(inputOf(el).getAttribute("aria-activedescendant")).toBe("ds-select-option-2");
    });

    test("Espacio abre y elige en el select no filtrable", async () => {
      const el = await render(html`<${Select} options=${fruits}></${Select}>`);
      await key(el, " ");
      expect(el.isOpen).toBe(true);
      expect(inputOf(el).getAttribute("aria-activedescendant")).toBe("ds-select-option-0");
      await key(el, "ArrowDown");
      await key(el, " ");
      expect(el.value).toBe("pear");
    });

    test("Escape cierra sin elegir y Tab cierra", async () => {
      const el = await render(html`<${Select} options=${fruits}></${Select}>`);
      const changes = record(el, "ds-change");
      await key(el, "ArrowDown");
      const esc = await key(el, "Escape");
      expect(esc.defaultPrevented).toBe(true);
      expect(el.isOpen).toBe(false);
      await key(el, "ArrowDown");
      const tab = await key(el, "Tab");
      expect(tab.defaultPrevented).toBe(false);
      expect(el.isOpen).toBe(false);
      expect(el.value).toBe("");
      expect(changes).toHaveLength(0);
    });

    test("Escape con la lista cerrada no hace nada", async () => {
      const el = await render(html`<${Select} options=${fruits}></${Select}>`);
      const esc = await key(el, "Escape");
      expect(esc.defaultPrevented).toBe(false);
    });
  });

  describe("filtrable", () => {
    test("escribir filtra, emite ds-search con detail y Enter elige la primera coincidencia", async () => {
      const el = await render(
        html`<${Select} options=${fruits} isFilterable placeholder="Busca"></${Select}>`,
      );
      const searches = record(el, "ds-search");
      const changes = record(el, "ds-change");
      await type(el, "er");
      expect(el.isOpen).toBe(true);
      expect(optionsOf(el).map((o) => o.textContent)).toEqual(["Pera"]);
      expect(searches.map((e) => e.detail)).toEqual([{ query: "e" }, { query: "er" }]);
      expect(inputOf(el).getAttribute("aria-autocomplete")).toBe("list");
      await key(el, "Enter");
      expect(el.value).toBe("pear");
      expect(changes).toHaveLength(1);
      expect(inputOf(el).value).toBe("");
      expect(inputOf(el).placeholder).toBe("Pera");
    });

    test("sin coincidencias la lista queda vacía y Enter no elige nada", async () => {
      const el = await render(html`<${Select} options=${fruits} isFilterable></${Select}>`);
      await type(el, "xyz");
      expect(optionsOf(el)).toHaveLength(0);
      await key(el, "Enter");
      expect(el.value).toBe("");
    });

    test("Escape cierra y limpia la búsqueda", async () => {
      const el = await render(html`<${Select} options=${fruits} isFilterable></${Select}>`);
      await type(el, "pe");
      await key(el, "Escape");
      expect(el.isOpen).toBe(false);
      expect(inputOf(el).value).toBe("");
      expect(optionsOf(el)).toHaveLength(3);
    });

    test("el clic en el input filtrable abre pero no cierra", async () => {
      const el = await render(html`<${Select} options=${fruits} isFilterable></${Select}>`);
      inputOf(el).click();
      await el.updated;
      inputOf(el).click();
      await el.updated;
      expect(el.isOpen).toBe(true);
    });
  });

  describe("variante numérica", () => {
    test('usa type="text" con inputmode numérico, sin role en <input type="number">', async () => {
      const el = await render(
        html`<${Select} options=${numbers} variant="number" isFilterable></${Select}>`,
      );
      const input = inputOf(el);
      expect(input.type).toBe("text");
      expect(input.getAttribute("inputmode")).toBe("numeric");
      expect(input.getAttribute("role")).toBe("combobox");
    });

    test("solo acepta dígitos y nunca supera el mayor valor", async () => {
      const small = [1, 2, 3, 10, 12].map((n) => ({ value: String(n), label: String(n) }));
      const el = await render(
        html`<${Select} options=${small} variant="number" isFilterable></${Select}>`,
      );
      // "e" is not a digit and 15 is larger than 12
      await type(el, "1e5");
      expect(inputOf(el).value).toBe("1");
      // numeric filter matches by prefix
      expect(optionsOf(el).map((o) => o.textContent)).toEqual(["1", "10", "12"]);
      await type(el, "2");
      expect(inputOf(el).value).toBe("12");
      await key(el, "Enter");
      expect(el.value).toBe("12");
    });

    test("sin etiquetas numéricas no aplica límite", async () => {
      const el = await render(
        html`<${Select} options=${fruits} variant="number" isFilterable></${Select}>`,
      );
      await type(el, "123");
      expect(inputOf(el).value).toBe("123");
    });
  });

  describe("lista y posición", () => {
    test("clic fuera cierra y no deja listeners en document", async () => {
      const add = vi.spyOn(document, "addEventListener");
      const remove = vi.spyOn(document, "removeEventListener");
      const el = await render(html`<${Select} options=${fruits}></${Select}>`);
      for (let i = 0; i < 3; i++) {
        inputOf(el).click();
        await el.updated;
        expect(el.isOpen).toBe(true);
        document.body.click();
        await el.updated;
        expect(el.isOpen).toBe(false);
      }
      const clicks = (spy: typeof add) => spy.mock.calls.filter(([type]) => type === "click");
      // one listener per opening, and each one removed when the list closes
      expect(clicks(add)).toHaveLength(3);
      const removed = clicks(remove).map(([, listener]) => listener);
      clicks(add).forEach(([, listener]) => expect(removed).toContain(listener));
    });

    test("con anchor positioning la lista es un popover del top layer bajo el combobox", async () => {
      const el = await render(html`<${Select} options=${fruits}></${Select}>`);
      const list = listOf(el);
      expect(list.getAttribute("popover")).toBe("manual");
      expect(list.matches(":popover-open")).toBe(false);
      inputOf(el).click();
      await el.updated;
      expect(list.matches(":popover-open")).toBe(true);
      const input = inputOf(el).getBoundingClientRect();
      const rect = list.getBoundingClientRect();
      expect(Math.abs(rect.top - input.bottom)).toBeLessThanOrEqual(2);
      expect(Math.abs(rect.width - input.width)).toBeLessThanOrEqual(2);
      el.isOpen = false;
      await el.updated;
      expect(list.matches(":popover-open")).toBe(false);
    });

    test("sin sitio debajo, la lista se abre encima del combobox", async () => {
      const el = await render(html`<${Select} options=${numbers}></${Select}>`);
      el.style.position = "fixed";
      el.style.bottom = "0";
      el.style.left = "0";
      inputOf(el).click();
      await el.updated;
      const input = inputOf(el).getBoundingClientRect();
      const rect = listOf(el).getBoundingClientRect();
      expect(Math.abs(rect.bottom - input.top)).toBeLessThanOrEqual(2);
    });

    test("sin anchor positioning la lista se posiciona en absoluto y se oculta cerrada", async () => {
      vi.spyOn(CSS, "supports").mockReturnValue(false);
      const el = await render(html`<${Select} options=${fruits}></${Select}>`);
      const list = listOf(el);
      expect(list.hasAttribute("popover")).toBe(false);
      expect(list.classList.contains("fallback")).toBe(true);
      expect(getComputedStyle(list).display).toBe("none");
      inputOf(el).click();
      await el.updated;
      expect(getComputedStyle(list).position).toBe("absolute");
      const input = inputOf(el).getBoundingClientRect();
      expect(Math.abs(list.getBoundingClientRect().top - input.bottom)).toBeLessThanOrEqual(2);
    });
  });

  describe("accesibilidad", () => {
    test("combobox con listbox controlado y nombre accesible", async () => {
      const el = await render(
        html`<${Select} options=${fruits} ariaLabel="Fruta" required state="error"></${Select}>`,
      );
      const input = inputOf(el);
      expect(input.getAttribute("role")).toBe("combobox");
      expect(input.getAttribute("aria-label")).toBe("Fruta");
      expect(input.getAttribute("aria-controls")).toBe(listOf(el).id);
      expect(input.getAttribute("aria-expanded")).toBe("false");
      expect(input.getAttribute("aria-required")).toBe("true");
      expect(input.getAttribute("aria-invalid")).toBe("true");
      expect(listOf(el).getAttribute("role")).toBe("listbox");
      expect(optionsOf(el).every((o) => o.getAttribute("role") === "option")).toBe(true);
    });

    test("con label visible el input se nombra por el <label>", async () => {
      const el = await render(html`<${Select} options=${fruits} label="Fruta"></${Select}>`);
      expect(inputOf(el).hasAttribute("aria-label")).toBe(false);
      expect(el.shadowRoot.querySelector("label").htmlFor).toBe("select-input");
    });
  });
});

describe("ds-select 2.0", () => {
  const inForm = async (template: unknown) => {
    const form: HTMLFormElement = fixture(html`<form>${template}</form>`);
    const el: any = form.querySelector("ds-select");
    await el.mounted;
    await el.updated;
    return { form, el };
  };

  test("emite solo ds-search y ds-change (3.0 quitó SearchSelect/ChangeSelect)", async () => {
    const el = await render(html`<${Select} options=${fruits} isFilterable></${Select}>`);
    const seen: [string, unknown][] = [];
    const on = (e: Event) => seen.push([e.type, (e as CustomEvent).detail]);
    const types = ["ds-search", "SearchSelect", "ds-change", "ChangeSelect"];
    types.forEach((t) => document.addEventListener(t, on));
    await type(el, "p");
    await key(el, "Enter");
    types.forEach((t) => document.removeEventListener(t, on));
    expect(seen).toEqual([
      ["ds-search", { query: "p" }],
      ["ds-change", { value: "pear", label: "Pera" }],
    ]);
  });

  test("envía name=value solo con valor y form.reset() vuelve al inicial sin eventos", async () => {
    const { form, el } = await inForm(html`<${Select} name="fruit" options=${fruits}></${Select}>`);
    expect(new FormData(form).has("fruit")).toBe(false);
    await key(el, "ArrowDown");
    await key(el, "ArrowDown");
    await key(el, "Enter");
    expect(new FormData(form).get("fruit")).toBe("pear");
    let events = 0;
    el.addEventListener("ds-change", () => events++);
    form.reset();
    await el.updated;
    await el.updated;
    expect(el.value).toBe("");
    expect(new FormData(form).has("fruit")).toBe(false);
    expect(events).toBe(0);
  });

  test("reset vuelve a la opción preseleccionada", async () => {
    const withSelected = fruits.map((o) => ({ ...o, selected: o.value === "apple" }));
    const { form, el } = await inForm(
      html`<${Select} name="fruit" options=${withSelected}></${Select}>`,
    );
    el.value = "plum";
    await el.updated;
    form.reset();
    await el.updated;
    await el.updated;
    expect(el.value).toBe("apple");
  });

  test("required sin valor invalida el formulario hasta elegir", async () => {
    const { form, el } = await inForm(
      html`<${Select} name="fruit" options=${fruits} required></${Select}>`,
    );
    expect(form.checkValidity()).toBe(false);
    expect(el.validity.valueMissing).toBe(true);
    await key(el, "ArrowDown");
    await key(el, "Enter");
    expect(form.checkValidity()).toBe(true);
  });

  test("un fieldset deshabilitado lo deshabilita sin cambiar la prop", async () => {
    const form: HTMLFormElement = fixture(
      html`<form><fieldset disabled><${Select} name="fruit" options=${fruits}></${Select}></fieldset></form>`,
    );
    const el: any = form.querySelector("ds-select");
    await el.mounted;
    await el.updated;
    await el.updated;
    expect(inputOf(el).disabled).toBe(true);
    await key(el, "ArrowDown");
    expect(el.isOpen).toBe(false);
    expect(el.disabled).toBe(false);
  });
});

describe("Select: requiredMessage", () => {
  const invalidWith = async (template: ReturnType<typeof html>) => {
    const form: HTMLFormElement = fixture(html`<form>${template}</form>`);
    const el: any = form.querySelector("ds-select");
    await el.mounted;
    await el.updated;
    return el;
  };

  test("por defecto el mensaje es el español de 2.x", async () => {
    const el = await invalidWith(html`<${Select} name="f" required></${Select}>`);
    expect(el.requiredMessage).toBe("Selecciona una opción.");
    expect(el.validationMessage).toBe("Selecciona una opción.");
  });

  test("requiredMessage cambia el mensaje de validación", async () => {
    const el = await invalidWith(
      html`<${Select} name="f" required requiredMessage="Pick a fruit."></${Select}>`,
    );
    expect(el.validationMessage).toBe("Pick a fruit.");
  });
});

describe("Select KM", () => {
  const opts = [
    { label: "Producto digital", value: "p" },
    { label: "EdTech", value: "e" },
  ];

  test("etiqueta encima y caja de 44 px en surface-raised con el radio de control", async () => {
    const wrapper: any = fixture(
      html`<div style="--ds-color-surface-raised: rgb(1, 2, 3); --ds-radius-control: 6px"><${Select} label="Tipo de proyecto" options=${opts}></${Select}></div>`,
    );
    const el: any = wrapper.querySelector("ds-select");
    await el.mounted;
    await el.updated;
    const input = el.shadowRoot.querySelector("input") as HTMLElement;
    const label = el.shadowRoot.querySelector("label") as HTMLElement;
    const style = getComputedStyle(input);
    expect(style.backgroundColor).toBe("rgb(1, 2, 3)");
    expect(style.borderTopLeftRadius).toBe("6px");
    expect(input.getBoundingClientRect().height).toBeGreaterThanOrEqual(44);
    expect(label.getBoundingClientRect().bottom).toBeLessThanOrEqual(
      input.getBoundingClientRect().top,
    );
  });

  test("error colorea el borde y la ayuda", async () => {
    const wrapper: any = fixture(
      html`<div style="--ds-color-error: rgb(200, 0, 0); --ds-motion-fast: 0s"><${Select} state="error" helperText="Elige uno" options=${opts}></${Select}></div>`,
    );
    const el: any = wrapper.querySelector("ds-select");
    await el.mounted;
    await el.updated;
    expect(getComputedStyle(el.shadowRoot.querySelector("input")).borderTopColor).toBe(
      "rgb(200, 0, 0)",
    );
    expect(getComputedStyle(el.shadowRoot.querySelector(".helper-text")).color).toBe(
      "rgb(200, 0, 0)",
    );
  });
});
