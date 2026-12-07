import { define } from "../../define";
import { Badge } from "@karinmelissa/ds-badge";
import { html } from "@karinmelissa/config/html";
import { expect } from "storybook/test";
import { part, shadowOf } from "../../shadow";

const VARIANTS = ["neutral", "cta-1", "cta-2", "cta-3", "info", "success", "warning", "error"];

const { args, argTypes } = define(Badge, {
  argTypes: {
    variant: { control: "select", options: VARIANTS },
    text: { control: "text", description: "Default slot content" },
  },
});

type BadgeArgs = typeof Badge.props & { text: string };

const colourOf = (variant: string) =>
  variant.startsWith("cta")
    ? [`--ds-color-${variant}`, `--ds-color-on-${variant}`]
    : [`--ds-color-${variant}-subtle`, `--ds-color-${variant}`];

/** The fill and text of the badge resolve to the roles of its variant. */
const usesRoles =
  (variant: string) =>
  async ({ canvasElement }) => {
    const { host, root } = await shadowOf(canvasElement, "ds-badge");
    const [bg, fg] = colourOf(variant).map((role) =>
      getComputedStyle(host).getPropertyValue(role).trim(),
    );
    const probe = document.createElement("span");
    host.append(probe);
    const resolve = (value: string) => {
      probe.style.color = value;
      return getComputedStyle(probe).color;
    };
    const style = getComputedStyle(part(root, ".ds-badge"));
    await expect(style.backgroundColor).toBe(resolve(bg));
    await expect(style.color).toBe(resolve(fg));
    probe.remove();
  };

export default {
  title: "Atoms/Badge",
  component: "ds-badge",
  args: { ...args, text: "Producto" },
  argTypes,
  render: (props: BadgeArgs) => html`<ds-badge variant=${props.variant}>${props.text}</ds-badge>`,
  parameters: {
    docs: { canvas: { sourceState: "shown" } },
    layout: "centered",
  },
  tags: ["autodocs"],
};

export const Playground = {};

export const Neutral = {
  args: { text: "Edtech" },
  play: async ({ canvasElement }) => {
    const { host, root } = await shadowOf(canvasElement, "ds-badge");
    const style = getComputedStyle(part(root, ".ds-badge"));
    // KM: mono uppercase, but the text itself keeps its case
    await expect(style.textTransform).toBe("uppercase");
    await expect(host.textContent).toBe("Edtech");
    await expect(style.borderStyle).toBe("solid");
  },
};

export const Cta1 = { name: "CTA 1", args: { variant: "cta-1" }, play: usesRoles("cta-1") };
export const Cta2 = {
  name: "CTA 2",
  args: { variant: "cta-2", text: "Nuevo" },
  play: usesRoles("cta-2"),
};
export const Cta3 = {
  name: "CTA 3",
  args: { variant: "cta-3", text: "Software" },
  play: usesRoles("cta-3"),
};
export const Info = { args: { variant: "info", text: "En curso" }, play: usesRoles("info") };
export const Success = {
  args: { variant: "success", text: "Publicado" },
  play: usesRoles("success"),
};
export const Warning = {
  args: { variant: "warning", text: "Borrador" },
  play: usesRoles("warning"),
};
export const ErrorState = {
  name: "Error",
  args: { variant: "error", text: "Pausado" },
  play: usesRoles("error"),
};

/** KM's stack list: neutral badges, the speciality in cta-1. */
export const Stack = {
  render: () =>
    html`<div style="display: flex; flex-wrap: wrap; gap: 8px; max-width: 320px">
      <ds-badge variant="cta-1">Atomico</ds-badge>
      <ds-badge>TypeScript</ds-badge>
      <ds-badge>Storybook</ds-badge>
      <ds-badge>Vitest</ds-badge>
      <ds-badge>Playwright</ds-badge>
    </div>`,
};
