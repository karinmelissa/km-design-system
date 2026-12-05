import { define } from "../../define";
import { Button } from "@karinmelissa/ds-button";
import "@karinmelissa/ds-icon";
import { html } from "@karinmelissa/config/html";
import { expect, fn, waitFor } from "storybook/test";
import { part, shadowOf } from "../../shadow";

const { args, argTypes } = define(Button, {
  argTypes: {
    type: {
      control: "select",
      options: ["button", "submit", "reset"],
      description: "In a form: submit runs validation and submits it, reset resets it.",
    },
    variant: {
      control: "select",
      options: ["primary", "secondary", "tertiary", "cta-1", "cta-2", "cta-3"],
    },
    size: { control: "select", options: ["sm", "md", "lg"] },
    state: {
      control: "select",
      options: ["default", "success", "warning", "info", "error"],
      description: "Deprecated in 4.0 (removed in 5.0): use a variant.",
    },
    disabled: { control: "boolean" },
    loading: { control: "boolean" },
    icon: {
      control: "boolean",
      description: "Icon-only button: renders only the start/end slots.",
    },
    href: { control: "text", description: "If provided, the button renders as an anchor." },
    label: { control: "text", description: "Default slot content." },
  },
});

type ButtonArgs = typeof Button.props & { label: string; withIcons?: boolean; onClick: () => void };

// icons of the set, 20 px in controls (KM)
const icon = (slot: "start" | "end") =>
  html`<ds-icon
    slot=${slot}
    name=${slot === "start" ? "plus" : "arrow-right"}
    size="20"
  ></ds-icon>`;

export default {
  title: "Atoms/Button",
  component: "ds-button",
  args: { ...args, label: "Button", onClick: fn() },
  argTypes,
  render: (props: ButtonArgs) =>
    html`<ds-button
      type=${props.type}
      variant=${props.variant}
      size=${props.size}
      state=${props.state}
      disabled=${props.disabled}
      loading=${props.loading}
      icon=${props.icon}
      href=${props.href}
      ariaLabel=${props.ariaLabel}
      onclick=${props.onClick}
      >${props.withIcons ? icon("start") : ""}${props.icon ? "" : props.label}${props.withIcons ? icon("end") : ""}</ds-button
    >`,
  parameters: {
    docs: { canvas: { sourceState: "shown" } },
    layout: "centered",
  },
  tags: ["autodocs"],
};

export const Playground = {};

export const Primary = {
  args: { label: "Primary button" },
  play: async ({ args, canvasElement, userEvent }) => {
    const { root } = await shadowOf(canvasElement, "ds-button");
    await userEvent.click(part(root, "button"));
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
};

export const Secondary = { args: { variant: "secondary", label: "Secondary button" } };

export const Tertiary = { args: { variant: "tertiary", label: "Tertiary button" } };

/** Calls to action (KM): at most one per view. cta-1 converts («Contrátame»). */
export const Cta1 = {
  name: "CTA 1",
  args: { variant: "cta-1", label: "Descargar CV" },
  play: async ({ canvasElement }) => {
    const { host, root } = await shadowOf(canvasElement, "ds-button");
    const inner = part(root, "button");
    host.style.setProperty("--ds-motion-fast", "0s");
    const probe = document.createElement("span");
    probe.style.color = "var(--ds-color-cta-1)";
    canvasElement.append(probe);
    await expect(getComputedStyle(inner).backgroundColor).toBe(getComputedStyle(probe).color);
    probe.remove();
  },
};

/** cta-2 is the loudest, for events and launches. */
export const Cta2 = { name: "CTA 2", args: { variant: "cta-2", label: "Reserva tu plaza" } };

/** cta-3 confirms a positive action. */
export const Cta3 = { name: "CTA 3", args: { variant: "cta-3", label: "Confirmar" } };

export const Sizes = {
  render: () =>
    html`<div style="display:flex;gap:1rem;align-items:center">
      <ds-button size="sm">Small</ds-button>
      <ds-button size="md">Medium</ds-button>
      <ds-button size="lg">Large</ds-button>
    </div>`,
  play: async ({ canvasElement }) => {
    // KM: every size keeps a touch area of at least 44 px
    for (const host of Array.from(canvasElement.querySelectorAll("ds-button"))) {
      const { root } = await shadowOf(host.parentElement as HTMLElement, "ds-button");
      await expect(part(root, "button").getBoundingClientRect().height).toBeGreaterThanOrEqual(44);
    }
  },
};

export const WithIcons = { args: { withIcons: true, label: "Favourite" } };

export const IconOnly = { args: { icon: true, withIcons: true, ariaLabel: "Add to favourites" } };

export const Disabled = {
  args: { disabled: true, label: "Disabled button" },
  play: async ({ canvasElement }) => {
    const { root } = await shadowOf(canvasElement, "ds-button");
    await expect(part(root, "button")).toBeDisabled();
  },
};

export const Loading = {
  // the label stays the accessible name (visually hidden) while the spinner shows
  args: { loading: true, label: "Saving" },
  play: async ({ canvasElement }) => {
    const { root } = await shadowOf(canvasElement, "ds-button");
    const button = part(root, "button");
    await waitFor(() => expect(button).toHaveAttribute("aria-busy", "true"));
    await expect(button).toBeDisabled();
    await expect(button).toHaveAccessibleName("Saving");
  },
};

export const InForm = {
  name: "In a form",
  render: () =>
    html`<form aria-label="Newsletter" style="display:flex;gap:1rem;align-items:end">
      <label>Email <input name="email" type="email" required /></label>
      <ds-button type="reset" variant="secondary">Clear</ds-button>
      <ds-button type="submit">Subscribe</ds-button>
    </form>`,
  play: async ({ canvasElement, userEvent }) => {
    // type="submit" submits the form (validation runs) and type="reset" resets it
    const form = canvasElement.querySelector("form") as HTMLFormElement;
    const submitted: FormData[] = [];
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      submitted.push(new FormData(form));
    });
    const { root } = await shadowOf(canvasElement, 'ds-button[type="submit"]');
    const { root: resetRoot } = await shadowOf(canvasElement, 'ds-button[type="reset"]');
    const input = form.querySelector("input") as HTMLInputElement;
    await userEvent.click(part(root, "button"));
    await expect(submitted).toHaveLength(0); // required field empty: not submitted
    await userEvent.type(input, "ana@example.com");
    await userEvent.click(part(root, "button"));
    await waitFor(() => expect(submitted).toHaveLength(1));
    await expect(submitted[0].get("email")).toBe("ana@example.com");
    await userEvent.click(part(resetRoot, "button"));
    await waitFor(() => expect(input.value).toBe(""));
  },
};

export const DisabledLink = {
  name: "Disabled link",
  args: { href: "#docs", disabled: true, label: "Go to docs" },
  play: async ({ canvasElement }) => {
    const { root } = await shadowOf(canvasElement, "ds-button");
    const link = part(root, "a");
    await expect(link).not.toHaveAttribute("href");
    await expect(link).toHaveAttribute("aria-disabled", "true");
    await expect(link).toHaveAttribute("tabindex", "-1");
  },
};

export const Link = {
  args: { href: "#docs", label: "Go to docs" },
  play: async ({ canvasElement }) => {
    const { root } = await shadowOf(canvasElement, "ds-button");
    await expect(part(root, "a")).toHaveAttribute("href", "#docs");
  },
};

/* state is deprecated in 4.0 (removed in 5.0): these stories keep it covered until then */
export const Success = { args: { state: "success", label: "Success" } };

export const ErrorState = { name: "Error", args: { state: "error", label: "Error" } };

export const Info = { args: { state: "info", label: "Info" } };

export const Warning = { args: { state: "warning", label: "Warning" } };
