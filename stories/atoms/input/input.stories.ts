import { define } from "../../define";
import { Input } from "@karinmelissa/ds-input";
import { html } from "@karinmelissa/config/html";
import { expect, fn, waitFor } from "storybook/test";
import { part, shadowOf } from "../../shadow";

const { args, argTypes } = define(Input, {
  argTypes: {
    type: {
      control: "select",
      options: ["text", "password", "email", "number", "search", "tel", "url"],
    },
    state: { control: "select", options: ["default", "success", "error"] },
    label: { control: "text" },
    placeholder: { control: "text" },
    helperText: { control: "text" },
    value: { control: "text" },
    disabled: { control: "boolean" },
  },
});

type InputArgs = typeof Input.props & {
  onDsInput: (e: CustomEvent<string>) => void;
  onDsChange: (e: CustomEvent<string>) => void;
};

export default {
  title: "Atoms/Input",
  component: "ds-input",
  args: {
    ...args,
    type: "text",
    label: "Username",
    placeholder: "Enter your username",
    helperText: "Between 3 and 20 characters",
    onDsInput: fn(),
    onDsChange: fn(),
  },
  argTypes,
  render: (props: InputArgs) =>
    html`<ds-input
      type=${props.type}
      state=${props.state}
      label=${props.label}
      placeholder=${props.placeholder}
      helperText=${props.helperText}
      value=${props.value}
      disabled=${props.disabled}
      name=${props.name}
      showPasswordLabel=${props.showPasswordLabel}
      hidePasswordLabel=${props.hidePasswordLabel}
      onds-input=${props.onDsInput}
      onds-change=${props.onDsChange}
    ></ds-input>`,
  parameters: {
    docs: { canvas: { sourceState: "shown" } },
    layout: "centered",
  },
  tags: ["autodocs"],
};

export const Playground = {};

export const Filled = {
  args: { name: "username" },
  play: async ({ args, canvasElement, userEvent }) => {
    const { host, root } = await shadowOf(canvasElement, "ds-input");
    await userEvent.type(part(root, "input"), "jdoe");
    await waitFor(() => expect((host as HTMLElement & { value: string }).value).toBe("jdoe"));
    await expect(args.onDsInput).toHaveBeenCalledTimes(4);
    await expect(args.onDsInput.mock.lastCall[0].detail).toBe("jdoe");
  },
};

export const Password = {
  args: {
    type: "password",
    label: "Password",
    placeholder: "Enter your password",
    helperText: "",
    // accessible names of the toggle (2.x defaults "Mostrar/Ocultar contraseña")
    showPasswordLabel: "Show password",
    hidePasswordLabel: "Hide password",
  },
  play: async ({ canvasElement, userEvent }) => {
    const { root } = await shadowOf(canvasElement, "ds-input");
    const input = part<HTMLInputElement>(root, "input");
    const toggle = part(root, ".password-toggle");
    await expect(input).toHaveAttribute("type", "password");
    await expect(toggle).toHaveAccessibleName("Show password");
    await userEvent.click(toggle);
    await waitFor(() => expect(input).toHaveAttribute("type", "text"));
    await expect(toggle).toHaveAttribute("aria-pressed", "true");
    await expect(toggle).toHaveAccessibleName("Hide password");
  },
};

export const Email = {
  args: {
    label: "Email",
    placeholder: "name@example.com",
    helperText: "We send the receipt here",
    name: "email",
  },
  render: (props: InputArgs) =>
    html`<ds-input
      type="email"
      inputMode="email"
      autocomplete="email"
      autocapitalize="none"
      label=${props.label}
      placeholder=${props.placeholder}
      helperText=${props.helperText}
      name=${props.name}
    ></ds-input>`,
  play: async ({ canvasElement, userEvent }) => {
    // the HTML type, keyboard and autofill hints reach the inner input; validity follows the type
    const { host, root } = await shadowOf(canvasElement, "ds-input");
    const input = part<HTMLInputElement>(root, "input");
    await expect(input).toHaveAttribute("type", "email");
    await expect(input).toHaveAttribute("inputmode", "email");
    await expect(input).toHaveAttribute("autocomplete", "email");
    const field = host as HTMLElement & { validity: ValidityState };
    await userEvent.type(input, "jdoe");
    await waitFor(() => expect(field.validity.typeMismatch).toBe(true));
    await userEvent.type(input, "@example.com");
    await waitFor(() => expect(field.validity.valid).toBe(true));
  },
};

export const Success = {
  args: {
    state: "success",
    label: "Email",
    value: "jdoe@example.com",
    helperText: "Email verified",
  },
};

export const ErrorState = {
  name: "Error",
  args: {
    state: "error",
    label: "Email",
    value: "jdoe@",
    helperText: "Enter a valid email address",
  },
  play: async ({ canvasElement }) => {
    const { root } = await shadowOf(canvasElement, "ds-input");
    await expect(part(root, "input")).toHaveAttribute("aria-invalid", "true");
    // KM: the label sits above the box; the box is at least 44 px high
    await expect(part(root, "input")).toHaveAccessibleName("Email");
    await expect(part(root, ".box").getBoundingClientRect().height).toBeGreaterThanOrEqual(44);
  },
};

export const Disabled = {
  args: { disabled: true, label: "Username", placeholder: "Not editable" },
  play: async ({ canvasElement }) => {
    const { root } = await shadowOf(canvasElement, "ds-input");
    await expect(part(root, "input")).toBeDisabled();
  },
};

export const InForm = {
  args: {
    label: "Email",
    placeholder: "name@example.com",
    helperText: "We never share it",
    name: "email",
  },
  render: (props: InputArgs) =>
    html`<form aria-label="Sign up" onsubmit=${(e: Event) => e.preventDefault()}>
      <ds-input
        type="text"
        label=${props.label}
        placeholder=${props.placeholder}
        helperText=${props.helperText}
        name=${props.name}
        required
        onds-input=${props.onDsInput}
      ></ds-input>
      <button type="reset">Reset</button>
    </form>`,
  play: async ({ args, canvasElement, userEvent }) => {
    // form-associated: required validity, submitted value and form.reset()
    const form = canvasElement.querySelector("form") as HTMLFormElement;
    const { host, root } = await shadowOf(canvasElement, "ds-input");
    await waitFor(() => expect(form.checkValidity()).toBe(false));
    await userEvent.type(part(root, "input"), "a@b.c");
    await waitFor(() => expect(new FormData(form).get("email")).toBe("a@b.c"));
    await expect(form.checkValidity()).toBe(true);
    await expect(args.onDsInput).toHaveBeenCalledTimes(5);
    await userEvent.click(form.querySelector('button[type="reset"]') as HTMLButtonElement);
    await waitFor(() => expect((host as HTMLElement & { value: string }).value).toBe(""));
  },
};
