import { define } from '@atomico/storybook';
import { Select } from '@karinmelissa/ds-select';
import { html } from 'atomico';
import { expect, fn, waitFor } from 'storybook/test';
import { part, shadowOf } from '../../shadow';

const { argTypes } = define(Select, {
	argTypes: {
		label: { control: 'text' },
		placeholder: { control: 'text' },
		helperText: { control: 'text' },
		ariaLabel: { control: 'text', description: 'Accessible name when there is no label' },
		value: { control: 'text' },
		disabled: { control: 'boolean' },
		required: { control: 'boolean' },
		error: { control: 'boolean' },
		isOpen: { control: 'boolean' },
		isFilterable: { control: 'boolean' },
		variant: { control: 'select', options: ['string', 'number'] },
		options: { control: 'object' },
	},
});

type SelectArgs = typeof Select.props & {
	onChangeSelect: () => void;
	onSearchSelect: () => void;
};

const fruits = [
	{ label: 'Apple', value: 'apple' },
	{ label: 'Banana', value: 'banana' },
	{ label: 'Cherry', value: 'cherry' },
];

type SelectHost = HTMLElement & { value: string };

export default {
	title: 'Atoms/Select',
	component: 'ds-select',
	args: {
		label: 'Fruit',
		placeholder: 'Choose a fruit',
		helperText: 'Pick one option',
		value: '',
		disabled: false,
		required: false,
		error: false,
		isOpen: false,
		isFilterable: false,
		variant: 'string',
		options: fruits,
		onChangeSelect: fn(),
		onSearchSelect: fn(),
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
			error=${props.error}
			isOpen=${props.isOpen}
			isFilterable=${props.isFilterable}
			variant=${props.variant}
			options=${props.options}
			onChangeSelect=${props.onChangeSelect}
			onSearchSelect=${props.onSearchSelect}
		></ds-select>`,
	parameters: {
		docs: { canvas: { sourceState: 'shown' } },
		layout: 'centered',
	},
	tags: ['autodocs'],
};

export const Playground = {};

export const Selected = {
	play: async ({ canvasElement, userEvent }) => {
		const { host, root } = await shadowOf(canvasElement, 'ds-select');
		const combobox = part(root, '[role="combobox"]');
		await userEvent.click(combobox);
		await waitFor(() => expect(combobox).toHaveAttribute('aria-expanded', 'true'));
		await userEvent.click(part(root, 'ds-select-option[value="banana"]'));
		await waitFor(() => expect((host as SelectHost).value).toBe('banana'));
		await expect(combobox).toHaveAttribute('aria-expanded', 'false');
	},
};

export const ClosesOnOutsideClick = {
	play: async ({ canvasElement, userEvent }) => {
		const { host, root } = await shadowOf(canvasElement, 'ds-select');
		const combobox = part(root, '[role="combobox"]');
		// Open and close several times: every opening adds a document listener that
		// closing must remove, so the list keeps working on later openings.
		for (let i = 0; i < 2; i++) {
			await userEvent.click(combobox);
			await waitFor(() => expect(combobox).toHaveAttribute('aria-expanded', 'true'));
			await userEvent.click(canvasElement.ownerDocument.body);
			await waitFor(() => expect(combobox).toHaveAttribute('aria-expanded', 'false'));
		}
		// clicking outside closes the list without choosing an option
		await expect((host as SelectHost).value).toBe('');
	},
};

export const Filterable = {
	args: { isFilterable: true, placeholder: 'Type to filter' },
	play: async ({ args, canvasElement, userEvent }) => {
		const { root } = await shadowOf(canvasElement, 'ds-select');
		await userEvent.type(part(root, '[role="combobox"]'), 'ban');
		await waitFor(() => expect(root.querySelectorAll('ds-select-option')).toHaveLength(1));
		await expect(part(root, 'ds-select-option')).toHaveTextContent('Banana');
		await expect(args.onSearchSelect).toHaveBeenCalled();
	},
};

export const NumberVariant = {
	args: {
		variant: 'number',
		label: 'Quantity',
		placeholder: 'Choose a quantity',
		helperText: '',
		options: [1, 2, 3, 10, 12].map((n) => ({ label: String(n), value: String(n) })),
	},
};

export const ErrorState = {
	name: 'Error',
	args: { error: true, helperText: 'Choose a fruit to continue' },
};

export const Disabled = {
	args: { disabled: true, placeholder: 'Not available' },
	play: async ({ canvasElement }) => {
		const { root } = await shadowOf(canvasElement, 'ds-select');
		await expect(part(root, '[role="combobox"]')).toBeDisabled();
	},
};
