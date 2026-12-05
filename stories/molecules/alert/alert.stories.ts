import { define } from "../../define";
import { Alert } from "@karinmelissa/ds-alert";
import "@karinmelissa/ds-button";
import { html } from "@karinmelissa/config/html";
import { expect, fn, waitFor } from "storybook/test";
import { part, shadowOf } from "../../shadow";

const { args, argTypes } = define(Alert, {
  argTypes: {
    type: { control: "select", options: ["success", "error", "info", "warning"] },
    title: { control: "text" },
    open: { control: "boolean" },
    closeButton: { control: "boolean" },
    content: { control: "text", description: "Text for the `content` slot" },
    withActions: {
      control: "boolean",
      description: "Fills the `content-button` slot with two ds-button",
    },
  },
});

type AlertArgs = typeof Alert.props & {
  content: string;
  withActions: boolean;
  onDsClose: () => void;
};

export default {
  title: "Molecules/Alert",
  component: "ds-alert",
  args: {
    ...args,
    type: "success",
    title: "Changes saved",
    open: true,
    content: "Your profile was updated. The changes are visible to your team.",
    withActions: false,
    onDsClose: fn(),
  },
  argTypes,
  render: (props: AlertArgs) =>
    html`<ds-alert
      type=${props.type}
      title=${props.title}
      open=${props.open}
      closeButton=${props.closeButton}
      closeLabel=${props.closeLabel}
      onds-close=${props.onDsClose}
    >
      <div slot="content">${props.content}</div>
      ${
        props.withActions
          ? html`<div slot="content-button">
              <ds-button variant="secondary" size="sm">Undo</ds-button>
              <ds-button variant="primary" size="sm">View profile</ds-button>
            </div>`
          : ""
      }
    </ds-alert>`,
  parameters: {
    docs: { canvas: { sourceState: "shown" } },
    layout: "centered",
  },
  tags: ["autodocs"],
};

export const Playground = {};

export const Dismissible = {
  // closeLabel: the close button's accessible name (2.x default "Cerrar alerta")
  args: { closeButton: true, closeLabel: "Dismiss alert" },
  play: async ({ args, canvasElement, userEvent }) => {
    const { root } = await shadowOf(canvasElement, "ds-alert");
    await expect(part(root, '[role="status"]')).toBeVisible();
    await expect(part(root, "button.close-icon")).toHaveAccessibleName("Dismiss alert");
    await userEvent.click(part(root, "button.close-icon"));
    await waitFor(() => expect(root.querySelector(".alert-wrapper")).toBeNull());
    await expect(args.onDsClose).toHaveBeenCalledTimes(1);
  },
};

export const ErrorState = {
  name: "Error",
  args: {
    type: "error",
    title: "Payment failed",
    content: "The card was declined. Try another payment method.",
  },
  play: async ({ canvasElement }) => {
    // error and warning are urgent: announced with role="alert"
    const { root } = await shadowOf(canvasElement, "ds-alert");
    await expect(part(root, ".alert-wrapper")).toHaveAttribute("role", "alert");
  },
};

export const Info = {
  args: {
    type: "info",
    title: "New version available",
    content: "Reload the page to get the latest features.",
  },
};

export const Warning = {
  args: {
    type: "warning",
    title: "Storage almost full",
    content: "You have used 90% of your storage.",
  },
};

export const WithButtons = {
  args: { withActions: true, closeButton: true },
  play: async ({ canvasElement }) => {
    // 4.0: the alert leaves its buttons as the app set them (no state tinting)
    const { root } = await shadowOf(canvasElement, "ds-alert");
    const buttons = canvasElement.querySelectorAll('[slot="content-button"] ds-button');
    // ds-button keeps its own default (state="default"); the alert does not set its type
    buttons.forEach((b) => expect(b).toHaveAttribute("state", "default"));
    // the close button keeps a 44 px touch area
    const close = part(root, "button.close-icon").getBoundingClientRect();
    await expect([close.width, close.height]).toEqual([44, 44]);
  },
};

export const Hidden = {
  args: { open: false },
  play: async ({ canvasElement }) => {
    const { root } = await shadowOf(canvasElement, "ds-alert");
    await expect(root.querySelector(".alert-wrapper")).toBeNull();
  },
};
