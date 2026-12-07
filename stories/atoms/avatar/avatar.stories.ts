import { define } from "../../define";
import { Avatar } from "@karinmelissa/ds-avatar";
import { html } from "@karinmelissa/config/html";
import { expect, waitFor } from "storybook/test";
import { part, shadowOf } from "../../shadow";

// a flat illustration as the photo, so the stories need no network
const PHOTO =
  "data:image/svg+xml," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 72 72"><rect width="72" height="72" fill="#D9A441"/><circle cx="36" cy="28" r="13" fill="#9A4F1C"/><rect x="14" y="46" width="44" height="26" rx="22" fill="#5E6B3A"/></svg>`,
  );

const { args, argTypes } = define(Avatar, {
  argTypes: {
    name: { control: "text" },
    src: { control: "text" },
    size: { control: "select", options: ["sm", "md", "lg"] },
    status: { control: "select", options: ["", "available", "away"] },
  },
});

type AvatarArgs = typeof Avatar.props;

export default {
  title: "Atoms/Avatar",
  component: "ds-avatar",
  args: { ...args, name: "Ana Ruiz" },
  argTypes,
  render: (props: AvatarArgs) =>
    html`<ds-avatar
      name=${props.name}
      src=${props.src}
      size=${props.size}
      status=${props.status}
      availableLabel=${props.availableLabel}
      awayLabel=${props.awayLabel}
    ></ds-avatar>`,
  parameters: {
    docs: { canvas: { sourceState: "shown" } },
    layout: "centered",
  },
  tags: ["autodocs"],
};

export const Playground = {};

export const Initials = {
  play: async ({ canvasElement }) => {
    const { root } = await shadowOf(canvasElement, "ds-avatar");
    const avatar = part(root, '[role="img"]');
    await expect(avatar).toHaveAccessibleName("Ana Ruiz");
    await expect(part(root, ".ds-avatar-initials")).toHaveTextContent("AR");
  },
};

export const Photo = {
  args: { name: "Karin Melissa", src: PHOTO, size: "lg" },
  play: async ({ canvasElement }) => {
    const { root } = await shadowOf(canvasElement, "ds-avatar");
    // the photo is decorative inside the named image
    await expect(part(root, "img")).toHaveAttribute("alt", "");
    await expect(part(root, '[role="img"]')).toHaveAccessibleName("Karin Melissa");
  },
};

/** When the photo fails to load, the initials show instead. */
export const BrokenPhoto = {
  name: "Broken photo",
  args: { name: "Juan Pérez", src: "data:image/png;base64,bm90LWFuLWltYWdl" },
  play: async ({ canvasElement }) => {
    const { root } = await shadowOf(canvasElement, "ds-avatar");
    await waitFor(() => expect(root.querySelector(".ds-avatar-initials")).toHaveTextContent("JP"));
  },
};

export const Sizes = {
  render: () =>
    html`<div style="display: flex; align-items: center; gap: 20px">
      <ds-avatar name="Lucía Gómez" size="sm"></ds-avatar>
      <ds-avatar name="Juan Pérez" size="md"></ds-avatar>
      <ds-avatar name="Ana Ruiz" size="lg"></ds-avatar>
    </div>`,
  play: async ({ canvasElement }) => {
    const sizes = [...canvasElement.querySelectorAll("ds-avatar")].map((el) =>
      Math.round(el.getBoundingClientRect().width),
    );
    await expect(sizes).toEqual([32, 48, 72]);
  },
};

export const Available = {
  args: { status: "available", size: "lg" },
  play: async ({ canvasElement }) => {
    const { root } = await shadowOf(canvasElement, "ds-avatar");
    await expect(part(root, '[role="img"]')).toHaveAccessibleName("Ana Ruiz, disponible");
  },
};

export const Away = {
  args: { status: "away", size: "lg" },
  play: async ({ canvasElement }) => {
    const { root } = await shadowOf(canvasElement, "ds-avatar");
    await expect(part(root, '[role="img"]')).toHaveAccessibleName("Ana Ruiz, ausente");
  },
};
