import { html } from "@karinmelissa/config/html";
import { fixture } from "@karinmelissa/config/test-dom";
import { c, useEffect, useProp } from "atomico";
import { useFieldsetDisabled, useFormField } from "./index";

// a minimal form field built on the hooks, as the components use them
const TestField = c(
  ({ value, required }) => {
    const internals = useFormField();
    const fieldsetDisabled = useFieldsetDisabled();
    const [, setValue] = useProp<string>("value");
    useEffect(() => {
      internals.setFormValue(value || null);
      if (required && !value) internals.setValidity({ valueMissing: true }, "Required");
      else internals.setValidity({});
    }, [value, required]);
    return (
      <host shadowDom>
        <input
          disabled={fieldsetDisabled}
          oninput={(e: Event) => setValue((e.target as HTMLInputElement).value)}
        />
      </host>
    );
  },
  {
    props: {
      value: { type: String, value: (): string => "" },
      required: { type: Boolean, value: (): boolean => false },
    },
    form: true,
  },
);
customElements.define("ds-core-test-field", TestField);

const formWith = async (inner: string) => {
  const form = fixture<HTMLFormElement>(html`<form></form>`);
  form.innerHTML = inner;
  const el = form.querySelector("ds-core-test-field") as any;
  await el.mounted;
  await el.updated;
  return { form, el };
};

describe("useFormField", () => {
  test("expone en el host form, validity, validationMessage, willValidate y los métodos", async () => {
    const { form, el } = await formWith(
      `<ds-core-test-field name="q" required></ds-core-test-field>`,
    );
    expect(el.form).toBe(form);
    expect(el.willValidate).toBe(true);
    expect(el.validity.valueMissing).toBe(true);
    expect(el.validationMessage).toBe("Required");
    expect(el.checkValidity()).toBe(false);
    expect(el.reportValidity()).toBe(false);
    el.value = "x";
    await el.updated;
    expect(el.checkValidity()).toBe(true);
    expect(new FormData(form).get("q")).toBe("x");
  });
});

describe("useFieldsetDisabled", () => {
  test("sigue a un fieldset deshabilitado sin tocar la prop disabled", async () => {
    const { form, el } = await formWith(
      `<fieldset><ds-core-test-field name="q"></ds-core-test-field></fieldset>`,
    );
    const field = () => el.shadowRoot.querySelector("input") as HTMLInputElement;
    expect(field().disabled).toBe(false);
    form.querySelector("fieldset")!.disabled = true;
    await el.updated;
    await el.updated;
    expect(field().disabled).toBe(true);
    form.querySelector("fieldset")!.disabled = false;
    await el.updated;
    await el.updated;
    expect(field().disabled).toBe(false);
  });
});
