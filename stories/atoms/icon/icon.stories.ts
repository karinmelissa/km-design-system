import { define } from "@atomico/storybook";
import { Icon, iconNames } from "@karinmelissa/ds-icon";
import { html } from "@karinmelissa/config/html";
import { expect } from "storybook/test";
import { part, shadowOf } from "../../shadow";

// ds-icon draws one icon of the set with currentColor. The other components use it
// for their close, eye, chevron and status icons.
const { args, argTypes } = define(Icon, {
  argTypes: {
    name: { control: "select", options: iconNames },
    size: { control: { type: "number", min: 8, max: 96, step: 4 } },
    label: { control: "text", description: "Accessible name; empty = decorative" },
  },
});

type IconArgs = { name: string; size: number; label: string };

export default {
  title: "Atoms/Icon",
  component: "ds-icon",
  args: { ...args, name: "info", size: 24, label: "" },
  argTypes,
  render: (props: IconArgs) =>
    html`<ds-icon name=${props.name} size=${props.size} label=${props.label}></ds-icon>`,
  parameters: {
    docs: { canvas: { sourceState: "shown" } },
    layout: "centered",
  },
  tags: ["autodocs"],
};

export const Playground = {
  play: async ({ canvasElement }) => {
    const { root } = await shadowOf(canvasElement, "ds-icon");
    const svg = part(root, "svg");
    await expect(svg).toHaveAttribute("aria-hidden", "true");
    await expect(svg).toHaveAttribute("width", "24");
  },
};

/** Every icon of the set, at the default size. */
export const AllIcons = {
  render: () =>
    html`<div
      style="display: grid; grid-template-columns: repeat(4, 7rem); gap: 1rem; text-align: center"
    >
      ${iconNames.map(
        (name) =>
          html`<figure style="margin: 0; display: grid; justify-items: center; gap: 0.25rem">
            <ds-icon name=${name}></ds-icon>
            <figcaption style="font: 12px/16px monospace">${name}</figcaption>
          </figure>`,
      )}
    </div>`,
  play: async ({ canvasElement }) => {
    const icons = canvasElement.querySelectorAll("ds-icon");
    await expect(icons).toHaveLength(iconNames.length);
    for (const icon of Array.from(icons)) {
      const { root } = await shadowOf(icon.parentElement as HTMLElement, "ds-icon");
      await expect(part(root, "svg path")).toHaveAttribute("d");
    }
  },
};

export const Sizes = {
  render: () =>
    html`<div style="display: flex; align-items: center; gap: 1rem">
      ${[16, 20, 24, 32, 48].map((size) => html`<ds-icon name="success" size=${size}></ds-icon>`)}
    </div>`,
};

/** With `label` the icon is an image with an accessible name. */
export const Labelled = {
  args: { name: "warning", label: "Warning" },
  play: async ({ canvasElement }) => {
    const { root } = await shadowOf(canvasElement, "ds-icon");
    const svg = part(root, "svg");
    await expect(svg).toHaveAttribute("role", "img");
    await expect(svg).toHaveAccessibleName("Warning");
  },
};

/** The icon takes the text colour of its context (here a feedback role). */
export const ColourFromContext = {
  render: () =>
    html`<p
      style="display: flex; align-items: center; gap: 0.5rem; margin: 0; color: var(--ds-color-error)"
    >
      <ds-icon name="error"></ds-icon>
      <span>Payment failed</span>
    </p>`,
  play: async ({ canvasElement }) => {
    const { root } = await shadowOf(canvasElement, "ds-icon");
    const text = canvasElement.querySelector("span") as HTMLElement;
    await expect(getComputedStyle(part(root, "svg")).color).toBe(getComputedStyle(text).color);
  },
};
