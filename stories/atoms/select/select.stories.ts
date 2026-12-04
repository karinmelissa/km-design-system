import { define } from "@atomico/storybook";
import { Select } from "@karinmelissa/ds-select";
import { html } from "@karinmelissa/config/html";
import { expect, fn, waitFor } from "storybook/test";
import { part, shadowOf } from "../../shadow";

const { argTypes } = define(Select, {
  argTypes: {
    label: { control: "text" },
    placeholder: { control: "text" },
    helperText: { control: "text" },
    ariaLabel: { control: "text", description: "Accessible name when there is no label" },
    value: { control: "text" },
    disabled: { control: "boolean" },
    required: { control: "boolean" },
    state: { control: "select", options: ["default", "error"] },
    isOpen: { control: "boolean" },
    isFilterable: { control: "boolean" },
    variant: { control: "select", options: ["string", "number"] },
    options: { control: "object" },
  },
});

type SelectArgs = typeof Select.props & {
  onDsChange: () => void;
  onDsSearch: () => void;
};

const fruits = [
  { label: "Apple", value: "apple" },
  { label: "Banana", value: "banana" },
  { label: "Cherry", value: "cherry" },
];

type SelectHost = HTMLElement & { value: string };

export default {
  title: "Atoms/Select",
  component: "ds-select",
  args: {
    label: "Fruit",
    placeholder: "Choose a fruit",
    helperText: "Pick one option",
    value: "",
    disabled: false,
    required: false,
    state: "default",
    isOpen: false,
    isFilterable: false,
    variant: "string",
    options: fruits,
    onDsChange: fn(),
    onDsSearch: fn(),
  },
  argTypes,
  render: (props: SelectArgs) =>
    html`<ds-select
      label=${props.label}
      placeholder=${props.placeholder}
      helperText=${props.helperText}
      ariaLabel=${props.ariaLabel}
      value=${props.value}
      disabled=${props.disabled}
      required=${props.required}
      requiredMessage=${props.requiredMessage}
      state=${props.state}
      isOpen=${props.isOpen}
      isFilterable=${props.isFilterable}
      variant=${props.variant}
      options=${props.options}
      onds-change=${props.onDsChange}
      onds-search=${props.onDsSearch}
    ></ds-select>`,
  parameters: {
    docs: { canvas: { sourceState: "shown" } },
    layout: "centered",
  },
  tags: ["autodocs"],
};

export const Playground = {};

export const Selected = {
  play: async ({ canvasElement, userEvent }) => {
    const { host, root } = await shadowOf(canvasElement, "ds-select");
    const combobox = part(root, '[role="combobox"]');
    await userEvent.click(combobox);
    await waitFor(() => expect(combobox).toHaveAttribute("aria-expanded", "true"));
    await userEvent.click(part(root, 'ds-select-option[value="banana"]'));
    await waitFor(() => expect((host as SelectHost).value).toBe("banana"));
    await expect(combobox).toHaveAttribute("aria-expanded", "false");
  },
};

export const ClosesOnOutsideClick = {
  play: async ({ canvasElement, userEvent }) => {
    const { host, root } = await shadowOf(canvasElement, "ds-select");
    const combobox = part(root, '[role="combobox"]');
    // Open and close several times: every opening adds a document listener that
    // closing must remove, so the list keeps working on later openings.
    for (let i = 0; i < 2; i++) {
      await userEvent.click(combobox);
      await waitFor(() => expect(combobox).toHaveAttribute("aria-expanded", "true"));
      await userEvent.click(canvasElement.ownerDocument.body);
      await waitFor(() => expect(combobox).toHaveAttribute("aria-expanded", "false"));
    }
    // clicking outside closes the list without choosing an option
    await expect((host as SelectHost).value).toBe("");
  },
};

export const Filterable = {
  args: { isFilterable: true, placeholder: "Type to filter" },
  play: async ({ args, canvasElement, userEvent }) => {
    const { root } = await shadowOf(canvasElement, "ds-select");
    await userEvent.type(part(root, '[role="combobox"]'), "ban");
    await waitFor(() => expect(root.querySelectorAll("ds-select-option")).toHaveLength(1));
    await expect(part(root, "ds-select-option")).toHaveTextContent("Banana");
    await expect(args.onDsSearch).toHaveBeenCalled();
  },
};

export const KeyboardSelection = {
  play: async ({ args, canvasElement, userEvent }) => {
    const { host, root } = await shadowOf(canvasElement, "ds-select");
    const combobox = part(root, '[role="combobox"]');
    combobox.focus();
    // ArrowDown opens on the first option, ArrowDown moves, Enter picks
    await userEvent.keyboard("{ArrowDown}");
    await waitFor(() => expect(combobox).toHaveAttribute("aria-expanded", "true"));
    await expect(combobox).toHaveAttribute("aria-activedescendant", "ds-select-option-0");
    await userEvent.keyboard("{ArrowDown}");
    await waitFor(() =>
      expect(combobox).toHaveAttribute("aria-activedescendant", "ds-select-option-1"),
    );
    await userEvent.keyboard("{Enter}");
    await waitFor(() => expect((host as SelectHost).value).toBe("banana"));
    await expect(combobox).toHaveAttribute("aria-expanded", "false");
    await expect(args.onDsChange).toHaveBeenCalledTimes(1);
    await expect(args.onDsChange.mock.calls[0][0].detail).toEqual({
      value: "banana",
      label: "Banana",
    });
  },
};

export const EscapeCloses = {
  args: { value: "cherry" },
  play: async ({ args, canvasElement, userEvent }) => {
    const { host, root } = await shadowOf(canvasElement, "ds-select");
    const combobox = part(root, '[role="combobox"]');
    combobox.focus();
    await userEvent.keyboard("{ArrowDown}");
    await waitFor(() => expect(combobox).toHaveAttribute("aria-expanded", "true"));
    await userEvent.keyboard("{ArrowDown}{Escape}");
    await waitFor(() => expect(combobox).toHaveAttribute("aria-expanded", "false"));
    // Escape keeps the chosen option and dispatches nothing
    await expect((host as SelectHost).value).toBe("cherry");
    await expect(args.onDsChange).not.toHaveBeenCalled();
  },
};

export const FilterWithoutResults = {
  args: { isFilterable: true, placeholder: "Type to filter" },
  play: async ({ canvasElement, userEvent }) => {
    const { host, root } = await shadowOf(canvasElement, "ds-select");
    const combobox = part(root, '[role="combobox"]');
    await userEvent.type(combobox, "kiwi");
    await waitFor(() => expect(root.querySelectorAll("ds-select-option")).toHaveLength(0));
    await userEvent.keyboard("{Enter}");
    await expect((host as SelectHost).value).toBe("");
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(combobox).toHaveValue(""));
  },
};

export const NumberVariant = {
  args: {
    variant: "number",
    label: "Quantity",
    placeholder: "Choose a quantity",
    helperText: "",
    options: [1, 2, 3, 10, 12].map((n) => ({ label: String(n), value: String(n) })),
  },
};

export const NumberFilterable = {
  args: { ...NumberVariant.args, isFilterable: true, placeholder: "Type a quantity" },
  play: async ({ canvasElement, userEvent }) => {
    // type="text" + inputmode="numeric": valid combobox (no aria-allowed-role violation)
    const { host, root } = await shadowOf(canvasElement, "ds-select");
    const combobox = part<HTMLInputElement>(root, '[role="combobox"]');
    await expect(combobox).toHaveAttribute("type", "text");
    await expect(combobox).toHaveAttribute("inputmode", "numeric");
    // "e" is not a digit and 15 is larger than the largest option (12)
    await userEvent.type(combobox, "1e5");
    await waitFor(() => expect(combobox).toHaveValue("1"));
    await userEvent.type(combobox, "2{Enter}");
    await waitFor(() => expect((host as SelectHost).value).toBe("12"));
  },
};

export const ErrorState = {
  name: "Error",
  args: { state: "error", helperText: "Choose a fruit to continue" },
};

export const Disabled = {
  args: { disabled: true, placeholder: "Not available" },
  play: async ({ canvasElement }) => {
    const { root } = await shadowOf(canvasElement, "ds-select");
    await expect(part(root, '[role="combobox"]')).toBeDisabled();
  },
};

export const InForm = {
  // requiredMessage: the validation message (2.x default "Selecciona una opción.")
  args: {
    label: "Fruit",
    helperText: "Required",
    required: true,
    requiredMessage: "Pick a fruit.",
  },
  render: (props: SelectArgs) =>
    html`<form aria-label="Order" onsubmit=${(e: Event) => e.preventDefault()}>
      <ds-select
        name="fruit"
        label=${props.label}
        placeholder=${props.placeholder}
        helperText=${props.helperText}
        required=${props.required}
        requiredMessage=${props.requiredMessage}
        options=${props.options}
        onds-change=${props.onDsChange}
      ></ds-select>
      <button type="reset">Reset</button>
    </form>`,
  play: async ({ canvasElement, userEvent }) => {
    // form-associated: required validity, submitted value and form.reset()
    const form = canvasElement.querySelector("form") as HTMLFormElement;
    const { host, root } = await shadowOf(canvasElement, "ds-select");
    await expect(form.checkValidity()).toBe(false);
    await expect((host as HTMLElement & { validationMessage: string }).validationMessage).toBe(
      "Pick a fruit.",
    );
    part(root, '[role="combobox"]').focus();
    await userEvent.keyboard("{ArrowDown}{ArrowDown}{Enter}");
    await waitFor(() => expect(new FormData(form).get("fruit")).toBe("banana"));
    await expect(form.checkValidity()).toBe(true);
    await userEvent.click(form.querySelector('button[type="reset"]') as HTMLButtonElement);
    await waitFor(() => expect((host as SelectHost).value).toBe(""));
    await expect(new FormData(form).has("fruit")).toBe(false);
  },
};
