import { define } from "../../define";
import { RadioGroup } from "@karinmelissa/ds-radio";
import { html } from "@karinmelissa/config/html";
import { expect, fn, waitFor } from "storybook/test";
import { part, shadowOf } from "../../shadow";

// <ds-radio-group> is the field (value, form, keyboard); <ds-radio> is each option.
const { args, argTypes } = define(RadioGroup, {
  argTypes: {
    label: { control: "text" },
    helperText: { control: "text" },
    state: { control: "select", options: ["default", "error"] },
    required: { control: "boolean" },
    disabled: { control: "boolean" },
    name: { control: "text" },
    value: { control: "select", options: ["", "freelance", "full-time", "talks"] },
  },
});

type RadioGroupArgs = typeof RadioGroup.props & {
  onDsChange: (e: CustomEvent) => void;
  disabledOption?: string;
};

const OPTIONS = [
  ["freelance", "Freelance"],
  ["full-time", "Tiempo completo"],
  ["talks", "Solo charlas"],
];

const radios = (disabledOption = "") =>
  OPTIONS.map(
    ([value, label]) =>
      html`<ds-radio
        value=${value}
        label=${label}
        disabled=${value === disabledOption}
      ></ds-radio>`,
  );

// the options are light-DOM children of the group: query them from the canvas
const options = (canvasElement: HTMLElement) =>
  [...canvasElement.querySelectorAll("ds-radio")] as (HTMLElement & { checked: boolean })[];

export default {
  title: "Atoms/Radio",
  component: "ds-radio-group",
  args: { ...args, label: "DISPONIBILIDAD", name: "availability", onDsChange: fn() },
  argTypes,
  render: (props: RadioGroupArgs) =>
    html`<ds-radio-group
      name=${props.name}
      value=${props.value}
      label=${props.label}
      helperText=${props.helperText}
      state=${props.state}
      required=${props.required}
      disabled=${props.disabled}
      requiredMessage=${props.requiredMessage}
      onds-change=${props.onDsChange}
      >${radios(props.disabledOption)}</ds-radio-group
    >`,
  parameters: {
    docs: { canvas: { sourceState: "shown" } },
    layout: "centered",
  },
  tags: ["autodocs"],
};

export const Playground = {
  args: { value: "freelance", helperText: "Puedes cambiarlo después" },
};

export const NoSelection = {
  name: "No selection",
  play: async ({ canvasElement }) => {
    const opts = options(canvasElement);
    await waitFor(() => expect(opts[0]).toHaveAttribute("tabindex", "0"));
    // one tab stop: only the first option is in the tab order
    await expect(opts.map((o) => o.getAttribute("tabindex"))).toEqual(["0", "-1", "-1"]);
    await expect(opts.every((o) => o.getAttribute("aria-checked") === "false")).toBe(true);
  },
};

export const Selected = {
  args: { value: "full-time" },
  play: async ({ args, canvasElement, userEvent }) => {
    const opts = options(canvasElement);
    await waitFor(() => expect(opts[1]).toHaveAttribute("aria-checked", "true"));
    await userEvent.click(opts[2]);
    await waitFor(() => expect(opts[2]).toHaveAttribute("aria-checked", "true"));
    await expect(opts[1]).toHaveAttribute("aria-checked", "false");
    await expect(args.onDsChange).toHaveBeenCalledTimes(1);
    await expect(args.onDsChange.mock.calls[0][0].detail).toEqual({
      value: "talks",
      name: "availability",
    });
    // KM: the option row is a 44 px touch target
    await expect(opts[2].getBoundingClientRect().height).toBeGreaterThanOrEqual(44);
  },
};

export const Keyboard = {
  args: { value: "freelance" },
  play: async ({ canvasElement, userEvent }) => {
    const opts = options(canvasElement);
    await waitFor(() => expect(opts[0]).toHaveAttribute("tabindex", "0"));
    opts[0].focus();
    await userEvent.keyboard("{ArrowDown}");
    await waitFor(() => expect(opts[1]).toHaveAttribute("aria-checked", "true"));
    await expect(opts[1]).toHaveFocus();
    // wraps at the ends
    await userEvent.keyboard("{ArrowDown}{ArrowDown}");
    await waitFor(() => expect(opts[0]).toHaveAttribute("aria-checked", "true"));
    await userEvent.keyboard("{ArrowUp}");
    await waitFor(() => expect(opts[2]).toHaveAttribute("aria-checked", "true"));
  },
};

export const DisabledOption = {
  name: "Disabled option",
  args: { value: "freelance", disabledOption: "full-time" },
  play: async ({ canvasElement, userEvent }) => {
    const opts = options(canvasElement);
    await waitFor(() => expect(opts[0]).toHaveAttribute("tabindex", "0"));
    opts[0].focus();
    // ArrowDown skips the disabled option
    await userEvent.keyboard("{ArrowDown}");
    await waitFor(() => expect(opts[2]).toHaveAttribute("aria-checked", "true"));
    await expect(opts[1]).toHaveAttribute("aria-disabled", "true");
  },
};

export const WithHelperText = {
  args: { helperText: "Solo una opción" },
  play: async ({ canvasElement }) => {
    const { root } = await shadowOf(canvasElement, "ds-radio-group");
    const group = part(root, '[role="radiogroup"]');
    await expect(group).toHaveAttribute("aria-labelledby", "label");
    await expect(group).toHaveAttribute("aria-describedby", "helper");
  },
};

export const ErrorState = {
  name: "Error",
  args: { state: "error", helperText: "Elige una opción para continuar" },
  play: async ({ canvasElement }) => {
    const { root } = await shadowOf(canvasElement, "ds-radio-group");
    await expect(part(root, '[role="radiogroup"]')).toHaveAttribute("aria-invalid", "true");
  },
};

export const Disabled = {
  args: { disabled: true, value: "talks" },
  play: async ({ args, canvasElement, userEvent }) => {
    const opts = options(canvasElement);
    await waitFor(() => expect(opts[2]).toHaveAttribute("aria-checked", "true"));
    await expect(opts.every((o) => o.getAttribute("tabindex") === "-1")).toBe(true);
    await userEvent.click(opts[0]);
    await expect(opts[0]).toHaveAttribute("aria-checked", "false");
    await expect(args.onDsChange).not.toHaveBeenCalled();
  },
};

export const Required = {
  args: { requiredMessage: "Elige tu disponibilidad." },
  render: (props: RadioGroupArgs) =>
    html`<form aria-label="Contacto">
      <ds-radio-group
        name=${props.name}
        label=${props.label}
        required
        requiredMessage=${props.requiredMessage}
        onds-change=${props.onDsChange}
        >${radios()}</ds-radio-group
      >
    </form>`,
  play: async ({ canvasElement, userEvent }) => {
    const form = canvasElement.querySelector("form") as HTMLFormElement;
    const { host } = await shadowOf(canvasElement, "ds-radio-group");
    const field = host as HTMLElement & { validationMessage: string };
    await waitFor(() => expect(form.checkValidity()).toBe(false));
    await expect(field.validationMessage).toBe("Elige tu disponibilidad.");
    await userEvent.click(options(canvasElement)[0]);
    await waitFor(() => expect(form.checkValidity()).toBe(true));
    await expect(new FormData(form).get("availability")).toBe("freelance");
  },
};

export const InDisabledFieldset = {
  render: (props: RadioGroupArgs) =>
    html`<form aria-label="Preferencias">
      <fieldset disabled>
        <legend>Preferencias (bloqueadas)</legend>
        <ds-radio-group name=${props.name} label=${props.label} onds-change=${props.onDsChange}
          >${radios()}</ds-radio-group
        >
      </fieldset>
    </form>`,
  play: async ({ args, canvasElement, userEvent }) => {
    const opts = options(canvasElement);
    await waitFor(() => expect(opts[0]).toHaveAttribute("tabindex", "-1"));
    await userEvent.click(opts[0]);
    await expect(opts[0]).toHaveAttribute("aria-checked", "false");
    await expect(args.onDsChange).not.toHaveBeenCalled();
  },
};
