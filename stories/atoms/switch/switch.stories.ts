import { define } from "../../define";
import { Switch } from "@karinmelissa/ds-switch";
import "@karinmelissa/ds-icon";
import { html } from "@karinmelissa/config/html";
import { expect, fn, waitFor } from "storybook/test";
import { part, shadowOf } from "../../shadow";

const { args, argTypes } = define(Switch, {
  argTypes: {
    checked: { control: "boolean" },
    disabled: { control: "boolean" },
    size: { control: "select", options: ["md", "sm"] },
    label: { control: "text" },
    ariaLabel: { control: "text" },
    name: { control: "text" },
    value: { control: "text" },
  },
});

type SwitchArgs = typeof Switch.props & { onDsChange: (e: CustomEvent) => void };

export default {
  title: "Atoms/Switch",
  component: "ds-switch",
  args: { ...args, label: "Animaciones", onDsChange: fn() },
  argTypes,
  render: (props: SwitchArgs) =>
    html`<ds-switch
      checked=${props.checked}
      disabled=${props.disabled}
      size=${props.size}
      label=${props.label}
      ariaLabel=${props.ariaLabel}
      name=${props.name}
      value=${props.value}
      onds-change=${props.onDsChange}
    ></ds-switch>`,
  parameters: {
    docs: { canvas: { sourceState: "shown" } },
    layout: "centered",
  },
  tags: ["autodocs"],
};

export const Playground = {};

export const Off = {
  args: { name: "animations", value: "yes" },
  play: async ({ args, canvasElement, userEvent }) => {
    const { root } = await shadowOf(canvasElement, "ds-switch");
    const control = part(root, '[role="switch"]');
    await expect(control).toHaveAttribute("aria-checked", "false");
    // the label is clickable too
    await userEvent.click(part(root, ".ds-switch-label"));
    await waitFor(() => expect(control).toHaveAttribute("aria-checked", "true"));
    await expect(args.onDsChange).toHaveBeenCalledTimes(1);
    await expect(args.onDsChange.mock.calls[0][0].detail).toEqual({
      checked: true,
      value: "yes",
      name: "animations",
    });
    // KM: the row is a 44 px touch target
    await expect(part(root, ".ds-switch").getBoundingClientRect().height).toBeGreaterThanOrEqual(
      44,
    );
  },
};

export const On = {
  args: { checked: true },
  play: async ({ args, canvasElement, userEvent }) => {
    const { root } = await shadowOf(canvasElement, "ds-switch");
    const control = part(root, '[role="switch"]');
    await expect(control).toHaveAttribute("aria-checked", "true");
    // keyboard: Space toggles (a native button)
    control.focus();
    await userEvent.keyboard(" ");
    await waitFor(() => expect(control).toHaveAttribute("aria-checked", "false"));
    await expect(args.onDsChange).toHaveBeenCalledTimes(1);
  },
};

export const Small = {
  args: { size: "sm", label: "Compacto" },
  play: async ({ canvasElement }) => {
    const { root } = await shadowOf(canvasElement, "ds-switch");
    const box = part(root, ".ds-switch-track").getBoundingClientRect();
    await expect(Math.round(box.width)).toBe(36);
    await expect(Math.round(box.height)).toBe(20);
  },
};

export const Disabled = {
  args: { disabled: true, label: "No disponible" },
  play: async ({ canvasElement }) => {
    const { root } = await shadowOf(canvasElement, "ds-switch");
    const control = part(root, '[role="switch"]');
    // the whole row is the native button, so the label is disabled with it
    await expect(control).toBeDisabled();
    await expect(control).toHaveAttribute("aria-checked", "false");
  },
};

export const DisabledOn = {
  name: "Disabled on",
  args: { disabled: true, checked: true, label: "Siempre activo" },
};

/**
 * Theme toggle recipe (KM ThemeSwitcher, decision 6): `sun` and `moon` flank the track, the
 * active icon in text-primary. In an app, set `data-mode` on `<html>` in the `ds-change`
 * handler; here it switches the mode of the frame around it.
 */
export const ThemeToggle = {
  name: "Theme toggle (recipe)",
  args: { label: "", ariaLabel: "Modo oscuro" },
  render: (props: SwitchArgs) =>
    html`<div
      data-mode="light"
      style="padding: 1rem; background: var(--ds-color-surface); color: var(--ds-color-text-primary)"
    >
      <ds-switch
        ariaLabel=${props.ariaLabel}
        onds-change=${(e: CustomEvent<{ checked: boolean }>) => {
          const frame = (e.target as HTMLElement).parentElement as HTMLElement;
          frame.dataset.mode = e.detail.checked ? "dark" : "light";
          props.onDsChange(e);
        }}
      >
        <ds-icon slot="start" name="sun" size=${20}></ds-icon>
        <ds-icon slot="end" name="moon" size=${20}></ds-icon>
      </ds-switch>
    </div>`,
  play: async ({ canvasElement, userEvent }) => {
    const { root } = await shadowOf(canvasElement, "ds-switch");
    const control = part(root, '[role="switch"]');
    await expect(control).toHaveAccessibleName("Modo oscuro");
    await userEvent.click(control);
    const frame = canvasElement.querySelector("[data-mode]") as HTMLElement;
    await waitFor(() => expect(frame.dataset.mode).toBe("dark"));
  },
};

export const InForm = {
  args: { name: "newsletter", label: "Recibir novedades" },
  render: (props: SwitchArgs) =>
    html`<form aria-label="Ajustes">
      <ds-switch
        name=${props.name}
        label=${props.label}
        onds-change=${props.onDsChange}
      ></ds-switch>
    </form>`,
  play: async ({ canvasElement, userEvent }) => {
    const form = canvasElement.querySelector("form") as HTMLFormElement;
    const { root } = await shadowOf(canvasElement, "ds-switch");
    await expect(new FormData(form).has("newsletter")).toBe(false);
    await userEvent.click(part(root, '[role="switch"]'));
    await waitFor(() => expect(new FormData(form).get("newsletter")).toBe("on"));
  },
};

export const InDisabledFieldset = {
  render: (props: SwitchArgs) =>
    html`<form aria-label="Preferencias">
      <fieldset disabled>
        <legend>Preferencias (bloqueadas)</legend>
        <ds-switch label=${props.label} onds-change=${props.onDsChange}></ds-switch>
      </fieldset>
    </form>`,
  play: async ({ canvasElement }) => {
    const { root } = await shadowOf(canvasElement, "ds-switch");
    await waitFor(() => expect(part(root, '[role="switch"]')).toBeDisabled());
  },
};
