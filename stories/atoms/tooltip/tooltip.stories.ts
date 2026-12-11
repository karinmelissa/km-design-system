import { define } from "../../define";
import { Tooltip } from "@karinmelissa/ds-tooltip";
import "@karinmelissa/ds-button";
import "@karinmelissa/ds-icon";
import { html } from "@karinmelissa/config/html";
import { expect, waitFor } from "storybook/test";
import { part, shadowOf } from "../../shadow";

const { args, argTypes } = define(Tooltip, {
  argTypes: {
    text: { control: "text" },
    placement: { control: "select", options: ["top", "bottom", "start", "end"] },
    delay: { control: "number" },
    open: { control: false },
  },
});

type TooltipArgs = typeof Tooltip.props;

// the trigger is the element that takes focus: a native button here
const trigger = html`<button
  type="button"
  style="min-height: 44px; padding: 10px 16px; font: inherit; color: var(--ds-color-text-primary); background: none; border: var(--ds-border-width) solid var(--ds-color-border); border-radius: var(--ds-radius-control)"
>
  github/km
</button>`;

export default {
  title: "Atoms/Tooltip",
  component: "ds-tooltip",
  args: { ...args, text: "Abre GitHub en otra pestaña", delay: 300 },
  argTypes,
  render: (props: TooltipArgs) =>
    html`<ds-tooltip text=${props.text} placement=${props.placement} delay=${props.delay}
      >${trigger}</ds-tooltip
    >`,
  parameters: {
    docs: { canvas: { sourceState: "shown" } },
    layout: "centered",
  },
  tags: ["autodocs"],
};

export const Playground = {};

/** Focus opens it after the delay; Escape closes it and focus stays on the trigger. */
export const Top = {
  play: async ({ canvasElement, userEvent }) => {
    const { host, root } = await shadowOf(canvasElement, "ds-tooltip");
    const button = canvasElement.querySelector("button") as HTMLButtonElement;
    // the bubble is in the shadow root: the trigger carries the description
    await waitFor(() =>
      expect(button).toHaveAttribute("aria-description", "Abre GitHub en otra pestaña"),
    );
    await expect(part(root, '[role="tooltip"]')).toHaveAttribute("aria-hidden", "true");
    await userEvent.tab();
    await expect(button).toHaveFocus();
    await waitFor(() => expect(host).toHaveAttribute("open"));
    await expect(part(root, '[role="tooltip"]')).toBeVisible();
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(host).not.toHaveAttribute("open"));
    await expect(button).toHaveFocus();
  },
};

/**
 * WCAG 1.4.13: the pointer can move onto the bubble without closing it. The bubble and a
 * transparent bridge over the 10 px gap belong to the tooltip, so a real pointer never
 * leaves it on the way. (Testing Library's simulated hover walks the light DOM and would
 * report a leave, so the play function checks the hit-testing instead.)
 */
export const Hoverable = {
  args: { delay: 0 },
  render: (props: TooltipArgs) =>
    html`<div style="padding: 64px 0 0">
      <ds-tooltip text=${props.text} delay=${0}>${trigger}</ds-tooltip>
    </div>`,
  play: async ({ canvasElement, userEvent }) => {
    const { host, root } = await shadowOf(canvasElement, "ds-tooltip");
    const button = canvasElement.querySelector("button") as HTMLButtonElement;
    await userEvent.hover(button);
    await waitFor(() => expect(host).toHaveAttribute("open"));
    const bubble = part(root, '[role="tooltip"]').getBoundingClientRect();
    const target = button.getBoundingClientRect();
    const x = target.left + target.width / 2;
    // the gap between trigger and bubble, and the bubble itself, hit the tooltip
    await expect(document.elementFromPoint(x, (bubble.bottom + target.top) / 2)).toBe(host);
    await expect(document.elementFromPoint(x, bubble.top + bubble.height / 2)).toBe(host);
    await userEvent.unhover(button);
    await waitFor(() => expect(host).not.toHaveAttribute("open"));
  },
};

const opened = (placement: string) => ({
  args: { placement, delay: 0 },
  // margin leaves room for the bubble inside the frame
  render: (props: TooltipArgs) =>
    html`<div style="padding: 64px 200px">
      <ds-tooltip text=${props.text} placement=${props.placement} delay=${0}>${trigger}</ds-tooltip>
    </div>`,
  play: async ({ canvasElement }) => {
    const { host } = await shadowOf(canvasElement, "ds-tooltip");
    (canvasElement.querySelector("button") as HTMLButtonElement).focus();
    await waitFor(() => expect(host).toHaveAttribute("open"));
  },
});

export const Bottom = opened("bottom");
export const Start = opened("start");
export const End = opened("end");

/**
 * Around a ds-button (here icon-only), the description reaches the inner button, which is
 * what takes focus and what screen readers announce. ds-chip passes it on the same way.
 */
export const OnADsButton = {
  name: "On a ds-button",
  args: { text: "Abre el repositorio en GitHub" },
  render: (props: TooltipArgs) =>
    html`<ds-tooltip text=${props.text} delay=${props.delay}>
      <ds-button icon variant="secondary" aria-label="GitHub"
        ><ds-icon slot="start" name="git-branch" size="20"></ds-icon
      ></ds-button>
    </ds-tooltip>`,
  play: async ({ canvasElement, userEvent }) => {
    const { host } = await shadowOf(canvasElement, "ds-tooltip");
    const { root } = await shadowOf(canvasElement, "ds-button");
    const inner = part<HTMLButtonElement>(root, "button");
    await waitFor(() =>
      expect(inner).toHaveAttribute("aria-description", "Abre el repositorio en GitHub"),
    );
    await expect(inner).toHaveAccessibleName("GitHub");
    // focus lands on the inner button (userEvent.tab does not walk into shadow roots)
    inner.focus();
    await waitFor(() => expect(host).toHaveAttribute("open"));
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(host).not.toHaveAttribute("open"));
    await expect(root.activeElement).toBe(inner);
  },
};
