import { define } from "../../define";
import { Loader } from "@karinmelissa/ds-loader";
import { html } from "@karinmelissa/config/html";
import { expect, waitFor } from "storybook/test";
import { part, shadowOf } from "../../shadow";

const { args, argTypes } = define(Loader, {
  argTypes: {
    variant: { control: "select", options: ["bar", "composition", "console", "progress"] },
    label: { control: "text" },
    value: { control: { type: "range", min: 0, max: 100 } },
    max: { control: "number" },
    delay: { control: "number" },
  },
});

type LoaderArgs = typeof Loader.props;

export default {
  title: "Atoms/Loader",
  component: "ds-loader",
  // stories show the loader at once; the Delayed story keeps KM's 300 ms
  args: { ...args, delay: 0, label: "Cargando proyectos" },
  argTypes,
  render: (props: LoaderArgs) =>
    html`<ds-loader
      variant=${props.variant}
      label=${props.label}
      value=${props.value}
      max=${props.max}
      delay=${props.delay}
    ></ds-loader>`,
  parameters: {
    docs: { canvas: { sourceState: "shown" } },
    layout: "centered",
  },
  tags: ["autodocs"],
};

export const Playground = {};

/** Default, for short waits: the three accent segments light up in turn. */
export const Bar = {
  play: async ({ canvasElement }) => {
    const { root } = await shadowOf(canvasElement, "ds-loader");
    const status = part(root, '[role="status"]');
    await expect(status).toHaveTextContent("Cargando proyectos");
    await expect(root.querySelectorAll(".ds-loader-segment").length).toBe(3);
  },
};

/** For full screens: the four pieces of the KM composition pulse clockwise. */
export const Composition = {
  args: { variant: "composition" },
  play: async ({ canvasElement }) => {
    const { root } = await shadowOf(canvasElement, "ds-loader");
    await expect(part(root, '[role="status"]')).toHaveTextContent("Cargando proyectos");
    await expect(root.querySelectorAll(".ds-loader-piece").length).toBe(4);
  },
};

/** For code or technical contexts. */
export const Console = {
  args: { variant: "console", label: "cargando" },
  play: async ({ canvasElement }) => {
    const { root } = await shadowOf(canvasElement, "ds-loader");
    // the prompt and the spinner are decoration: the region reads only the label
    await expect(part(root, '[role="status"]')).toHaveTextContent("cargando");
    await expect(part(root, ".ds-loader-prompt")).toHaveAttribute("aria-hidden", "true");
  },
};

/** Determinate: use it when the progress is known. */
export const Progress = {
  args: { variant: "progress", value: 62, label: "Subiendo proyectos.json" },
  play: async ({ canvasElement }) => {
    const { root } = await shadowOf(canvasElement, "ds-loader");
    const bar = part(root, '[role="progressbar"]');
    await expect(bar).toHaveAttribute("aria-valuenow", "62");
    await expect(bar).toHaveAttribute("aria-valuemax", "100");
    await expect(bar).toHaveAccessibleName("Subiendo proyectos.json");
    await expect(part(root, ".ds-loader-percent")).toHaveTextContent("62%");
  },
};

/** KM: show a loader only when the wait is longer than 300 ms (the default `delay`). */
export const Delayed = {
  args: { delay: 300 },
  play: async ({ canvasElement }) => {
    const { root } = await shadowOf(canvasElement, "ds-loader");
    const status = part(root, '[role="status"]');
    // the empty region is there from the start, so the label is announced when it appears
    await expect(status.textContent).toBe("");
    await expect(root.querySelector(".ds-loader-segments")).toBeNull();
    await waitFor(() => expect(status).toHaveTextContent("Cargando proyectos"), { timeout: 2000 });
  },
};
