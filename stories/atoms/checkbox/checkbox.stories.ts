import { define } from "../../define";
import { Checkbox } from "@karinmelissa/ds-checkbox";
import { html } from "@karinmelissa/config/html";
import { expect, fn, waitFor } from "storybook/test";
import { part, shadowOf } from "../../shadow";

const { args, argTypes } = define(Checkbox, {
  argTypes: {
    checked: { control: "boolean" },
    disabled: { control: "boolean" },
    indeterminate: { control: "boolean" },
    label: { control: "text" },
    helperText: { control: "text" },
    labelPosition: { control: "select", options: ["left", "right"] },
    name: { control: "text" },
    value: { control: "text" },
  },
});

type CheckboxArgs = typeof Checkbox.props & { onDsChange: (e: CustomEvent) => void };

export default {
  title: "Atoms/Checkbox",
  component: "ds-checkbox",
  args: { ...args, label: "Accept terms and conditions", onDsChange: fn() },
  argTypes,
  render: (props: CheckboxArgs) =>
    html`<ds-checkbox
      checked=${props.checked}
      disabled=${props.disabled}
      indeterminate=${props.indeterminate}
      label=${props.label}
      helperText=${props.helperText}
      labelPosition=${props.labelPosition}
      name=${props.name}
      value=${props.value}
      requiredMessage=${props.requiredMessage}
      onds-change=${props.onDsChange}
    ></ds-checkbox>`,
  parameters: {
    docs: { canvas: { sourceState: "shown" } },
    layout: "centered",
  },
  tags: ["autodocs"],
};

export const Playground = {
  args: { helperText: "You must accept to continue", name: "terms", value: "accepted" },
};

export const Unchecked = {
  args: { label: "Subscribe to the newsletter", name: "newsletter", value: "yes" },
  play: async ({ args, canvasElement, userEvent }) => {
    const { root } = await shadowOf(canvasElement, "ds-checkbox");
    const box = part(root, '[role="checkbox"]');
    await expect(box).toHaveAttribute("aria-checked", "false");
    await userEvent.click(box);
    await waitFor(() => expect(box).toHaveAttribute("aria-checked", "true"));
    await expect(args.onDsChange).toHaveBeenCalledTimes(1);
    await expect(args.onDsChange.mock.calls[0][0].detail).toEqual({
      checked: true,
      value: "yes",
      name: "newsletter",
    });
  },
};

export const Checked = {
  args: { checked: true, label: "Remember me" },
  play: async ({ canvasElement }) => {
    const { root } = await shadowOf(canvasElement, "ds-checkbox");
    const box = part(root, '[role="checkbox"]');
    await expect(box).toHaveAttribute("aria-checked", "true");
    // KM: the check is a ds-icon line icon, and the control is at least 44 px high
    await expect(part<HTMLElement & { name: string }>(root, "ds-icon").name).toBe("check");
    await expect(box.getBoundingClientRect().height).toBeGreaterThanOrEqual(44);
  },
};

export const Indeterminate = {
  args: { indeterminate: true, label: "Select all", helperText: "Some items are selected" },
  play: async ({ canvasElement, userEvent }) => {
    const { root } = await shadowOf(canvasElement, "ds-checkbox");
    const box = part(root, '[role="checkbox"]');
    await expect(box).toHaveAttribute("aria-checked", "mixed");
    await expect(part<HTMLElement & { name: string }>(root, "ds-icon").name).toBe("minus");
    await userEvent.click(box);
    await waitFor(() => expect(box).toHaveAttribute("aria-checked", "true"));
  },
};

export const Disabled = {
  args: { disabled: true, label: "Unavailable option", helperText: "This option is unavailable" },
  play: async ({ canvasElement }) => {
    const { root } = await shadowOf(canvasElement, "ds-checkbox");
    const box = part(root, '[role="checkbox"]');
    await expect(box).toHaveAttribute("aria-disabled", "true");
    await expect(box).toHaveAttribute("tabindex", "-1");
  },
};

export const DisabledChecked = {
  args: { checked: true, disabled: true, label: "Required setting" },
};

export const LabelLeft = {
  args: { labelPosition: "left", label: "Label on the left", helperText: "Helper text below" },
};

export const WithHelperText = {
  args: { label: "Subscribe to the newsletter", helperText: "We send one email a week" },
  play: async ({ args, canvasElement, userEvent }) => {
    // keyboard: Space toggles the checkbox
    const { root } = await shadowOf(canvasElement, "ds-checkbox");
    const box = part(root, '[role="checkbox"]');
    box.focus();
    await userEvent.keyboard(" ");
    await waitFor(() => expect(box).toHaveAttribute("aria-checked", "true"));
    await expect(args.onDsChange).toHaveBeenCalledTimes(1);
  },
};

export const Required = {
  // requiredMessage: the validation message (2.x default "Marca esta casilla para continuar.")
  args: {
    label: "I accept the terms",
    name: "terms",
    requiredMessage: "Accept the terms to continue.",
  },
  render: (props: CheckboxArgs) =>
    html`<form aria-label="Sign up">
      <ds-checkbox
        label=${props.label}
        name=${props.name}
        required
        requiredMessage=${props.requiredMessage}
        onds-change=${props.onDsChange}
      ></ds-checkbox>
    </form>`,
  play: async ({ canvasElement, userEvent }) => {
    const form = canvasElement.querySelector("form") as HTMLFormElement;
    const { host, root } = await shadowOf(canvasElement, "ds-checkbox");
    const field = host as HTMLElement & { validationMessage: string };
    await waitFor(() => expect(form.checkValidity()).toBe(false));
    await expect(field.validationMessage).toBe("Accept the terms to continue.");
    await userEvent.click(part(root, '[role="checkbox"]'));
    await waitFor(() => expect(form.checkValidity()).toBe(true));
  },
};

export const InDisabledFieldset = {
  args: { label: "Subscribe to the newsletter", name: "newsletter", value: "yes" },
  render: (props: CheckboxArgs) =>
    html`<form aria-label="Preferences">
      <fieldset disabled>
        <legend>Preferences (locked)</legend>
        <ds-checkbox
          label=${props.label}
          name=${props.name}
          value=${props.value}
          onds-change=${props.onDsChange}
        ></ds-checkbox>
      </fieldset>
    </form>`,
  play: async ({ args, canvasElement, userEvent }) => {
    // a disabled <fieldset> disables the form-associated checkbox
    const { root } = await shadowOf(canvasElement, "ds-checkbox");
    const box = part(root, '[role="checkbox"]');
    await waitFor(() => expect(box).toHaveAttribute("aria-disabled", "true"));
    await userEvent.click(box);
    await expect(box).toHaveAttribute("aria-checked", "false");
    await expect(args.onDsChange).not.toHaveBeenCalled();
  },
};
