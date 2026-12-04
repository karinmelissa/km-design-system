import { define } from "@atomico/storybook";
import { Chip } from "@karinmelissa/ds-chip";
import { html } from "@karinmelissa/config/html";
import { expect, fn, waitFor } from "storybook/test";
import { part, shadowOf } from "../../shadow";

const { args, argTypes } = define(Chip, {
  argTypes: {
    selected: { control: "boolean" },
    disabled: { control: "boolean" },
    ariaLabel: { control: "text", description: "Accessible label for the chip" },
    label: { control: "text", description: "Default slot content" },
    withIcon: { control: "boolean", description: "Fills the `icon` slot" },
  },
});

type ChipArgs = typeof Chip.props & { label: string; withIcon: boolean; onDsClick: () => void };

export default {
  title: "Atoms/Chip",
  component: "ds-chip",
  args: { ...args, label: "Design", withIcon: true, onDsClick: fn() },
  argTypes,
  render: (props: ChipArgs) =>
    html`<ds-chip
      selected=${props.selected}
      disabled=${props.disabled}
      ariaLabel=${props.ariaLabel}
      onds-click=${props.onDsClick}
      >${
        props.withIcon
          ? html`<svg slot="icon" aria-hidden="true" viewBox="0 0 16 16" width="16" height="16">
              <circle cx="8" cy="5" r="3" fill="currentColor" />
              <path d="M2 15c0-3.3 2.7-5 6-5s6 1.7 6 5z" fill="currentColor" />
            </svg>`
          : ""
      }<span>${props.label}</span></ds-chip
    >`,
  parameters: {
    docs: { canvas: { sourceState: "shown" } },
    layout: "centered",
  },
  tags: ["autodocs"],
};

export const Playground = {
  play: async ({ args, canvasElement, userEvent }) => {
    const { root } = await shadowOf(canvasElement, "ds-chip");
    const chip = part(root, '[role="button"]');
    await expect(chip).toHaveAttribute("aria-pressed", "false");
    await userEvent.click(chip);
    await waitFor(() => expect(chip).toHaveAttribute("aria-pressed", "true"));
    await expect(args.onDsClick).toHaveBeenCalledTimes(1);
  },
};

export const Selected = {
  args: { selected: true, label: "Selected" },
  play: async ({ args, canvasElement, userEvent }) => {
    const { root } = await shadowOf(canvasElement, "ds-chip");
    const chip = part(root, '[role="button"]');
    await expect(chip).toHaveAttribute("aria-pressed", "true");
    chip.focus();
    await userEvent.keyboard("{Enter}");
    await waitFor(() => expect(chip).toHaveAttribute("aria-pressed", "false"));
    await expect(args.onDsClick).toHaveBeenCalledTimes(1);
  },
};

export const KeyboardFocus = {
  args: { label: "Focused" },
  play: async ({ canvasElement }) => {
    const { root } = await shadowOf(canvasElement, "ds-chip");
    const chip = part(root, '[role="button"]');
    // userEvent.tab() does not move into shadow roots; with no pointer interaction
    // before it, a programmatic focus matches :focus-visible like a keyboard one
    chip.focus();
    await waitFor(() => expect(chip.matches(":focus-visible")).toBe(true));
    // the focus ring needs a defined colour token, or the outline is dropped
    const outline = getComputedStyle(chip);
    await expect(outline.outlineStyle).toBe("solid");
    await expect(outline.outlineWidth).toBe("4px");
  },
};

export const WithoutIcon = { args: { withIcon: false, label: "Text only" } };

export const Disabled = {
  args: { disabled: true, label: "Disabled" },
  play: async ({ canvasElement }) => {
    const { root } = await shadowOf(canvasElement, "ds-chip");
    const chip = part(root, '[role="button"]');
    await expect(chip).toHaveAttribute("aria-disabled", "true");
    await expect(chip).toHaveAttribute("tabindex", "-1");
  },
};

export const SelectedDisabled = {
  args: { selected: true, disabled: true, label: "Selected & disabled" },
};
