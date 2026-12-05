import { define } from "../../define";
import { Modal } from "@karinmelissa/ds-modal";
import { html } from "@karinmelissa/config/html";
import { expect, fn, waitFor } from "storybook/test";
import { part, shadowOf } from "../../shadow";

const { args, argTypes } = define(Modal, {
  argTypes: {
    title: { control: "text" },
    subtitle: { control: "text" },
    open: { control: "boolean" },
    content: { control: "text", description: "Default slot content" },
    withFooter: { control: "boolean", description: "Fills the `footer` slot with two ds-button" },
  },
});

type ModalArgs = typeof Modal.props & {
  content: string;
  withFooter: boolean;
  onDsClose: () => void;
};

export default {
  title: "Molecules/Modal",
  component: "ds-modal",
  args: {
    ...args,
    title: "Delete project",
    subtitle: "This action cannot be undone",
    open: true,
    content: "The project and its 12 files will be deleted for everyone on your team.",
    withFooter: true,
    onDsClose: fn(),
  },
  argTypes,
  render: (props: ModalArgs) =>
    html`<ds-modal
      title=${props.title}
      subtitle=${props.subtitle}
      open=${props.open}
      closeLabel=${props.closeLabel}
      onds-close=${props.onDsClose}
    >
      ${props.content}
      ${
        props.withFooter
          ? html`<div slot="footer">
              <ds-button variant="secondary">Cancel</ds-button>
              <ds-button variant="primary">Delete</ds-button>
            </div>`
          : ""
      }
    </ds-modal>`,
  parameters: {
    docs: { canvas: { sourceState: "shown" }, story: { inline: false, height: "360px" } },
    layout: "centered",
  },
  tags: ["autodocs"],
};

export const Playground = {};

export const KmPanel = {
  // KM: the 6 px signature stripe on top, at most 520 px wide, a 44 x 44 close button
  args: { withFooter: true },
  play: async ({ canvasElement }) => {
    const { root } = await shadowOf(canvasElement, "ds-modal");
    const dialog = part<HTMLDialogElement>(root, "dialog");
    await waitFor(() => expect(dialog.open).toBe(true));
    await expect(getComputedStyle(dialog, "::before").height).toBe("6px");
    await expect(dialog.getBoundingClientRect().width).toBeLessThanOrEqual(520);
    const close = part(root, ".modal__close").getBoundingClientRect();
    await expect([close.width, close.height]).toEqual([44, 44]);
  },
};

export const CloseWithButton = {
  // closeLabel: the close button's accessible name (2.x default "Cerrar")
  args: { closeLabel: "Close dialog" },
  play: async ({ args, canvasElement, userEvent }) => {
    const { host, root } = await shadowOf(canvasElement, "ds-modal");
    const dialog = part<HTMLDialogElement>(root, "dialog");
    await waitFor(() => expect(dialog.open).toBe(true));
    const close = part(root, ".modal__close");
    await expect(close).toHaveAttribute("aria-label", "Close dialog");
    await userEvent.click(part(close.shadowRoot as ShadowRoot, "button"));
    await waitFor(() => expect(dialog.open).toBe(false));
    await expect(host).not.toHaveAttribute("open");
    await expect(args.onDsClose).toHaveBeenCalledTimes(1);
  },
};

export const EscapeCloses = {
  play: async ({ args, canvasElement }) => {
    const { host, root } = await shadowOf(canvasElement, "ds-modal");
    const dialog = part<HTMLDialogElement>(root, "dialog");
    await waitFor(() => expect(dialog.open).toBe(true));
    // a real modal dialog: top layer, focus moved inside it
    await expect(dialog.matches(":modal")).toBe(true);
    await waitFor(() => expect(dialog.contains(root.activeElement)).toBe(true));
    // Escape on a modal <dialog> fires "cancel". A synthetic keydown (user-event) does
    // not reach the browser's dialog handling, so the play dispatches that event.
    dialog.dispatchEvent(new Event("cancel", { cancelable: true }));
    await waitFor(() => expect(dialog.open).toBe(false));
    await expect(host).not.toHaveAttribute("open");
    await expect(args.onDsClose).toHaveBeenCalledTimes(1);
  },
};

export const WithoutSubtitle = {
  args: { subtitle: "", title: "Session expired", withFooter: false },
};

export const Closed = {
  args: { open: false },
  play: async ({ canvasElement }) => {
    const { root } = await shadowOf(canvasElement, "ds-modal");
    await expect(part<HTMLDialogElement>(root, "dialog").open).toBe(false);
  },
};
