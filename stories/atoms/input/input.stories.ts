import { define } from '@atomico/storybook';
import { Input } from '@karinmelissa/ds-input';
import { html } from 'atomico';
import { expect, fn, waitFor } from 'storybook/test';
import { part, shadowOf } from '../../shadow';

const { args, argTypes } = define(Input, {
	argTypes: {
		type: { control: 'select', options: ['text', 'password', 'number', 'email', 'url'] },
		state: { control: 'select', options: ['default', 'success', 'error'] },
		label: { control: 'text' },
		placeholder: { control: 'text' },
		helperMessage: { control: 'text' },
		value: { control: 'text' },
		disabled: { control: 'boolean' },
	},
});

type InputArgs = typeof Input.props & {
	onOnInput: (e: CustomEvent<string>) => void;
	onOnChange: (e: CustomEvent<string>) => void;
};

export default {
	title: 'Atoms/Input',
	component: 'ds-input',
	args: {
		...args,
		type: 'text',
		label: 'Username',
		placeholder: 'Enter your username',
		helperMessage: 'Between 3 and 20 characters',
		onOnInput: fn(),
		onOnChange: fn(),
	},
	argTypes,
	render: (props: InputArgs) =>
		html`<ds-input
			type=${props.type}
			state=${props.state}
			label=${props.label}
			placeholder=${props.placeholder}
			helperMessage=${props.helperMessage}
			value=${props.value}
			disabled=${props.disabled}
			name=${props.name}
			onOnInput=${props.onOnInput}
			onOnChange=${props.onOnChange}
		></ds-input>`,
	parameters: {
		docs: { canvas: { sourceState: 'shown' } },
		layout: 'centered',
	},
	tags: ['autodocs'],
};

export const Playground = {};

export const Filled = {
	args: { name: 'username' },
	play: async ({ args, canvasElement, userEvent }) => {
		const { host, root } = await shadowOf(canvasElement, 'ds-input');
		await userEvent.type(part(root, 'input'), 'jdoe');
		await waitFor(() => expect((host as HTMLElement & { value: string }).value).toBe('jdoe'));
		await expect(args.onOnInput).toHaveBeenCalledTimes(4);
		await expect(args.onOnInput.mock.lastCall[0].detail).toBe('jdoe');
	},
};

export const Password = {
	args: { type: 'password', label: 'Password', placeholder: 'Enter your password', helperMessage: '' },
	play: async ({ canvasElement, userEvent }) => {
		const { root } = await shadowOf(canvasElement, 'ds-input');
		const input = part<HTMLInputElement>(root, 'input');
		const toggle = part(root, '.password-toggle');
		await expect(input).toHaveAttribute('type', 'password');
		await userEvent.click(toggle);
		await waitFor(() => expect(input).toHaveAttribute('type', 'text'));
		await expect(toggle).toHaveAttribute('aria-pressed', 'true');
	},
};

export const Success = {
	args: { state: 'success', label: 'Email', value: 'jdoe@example.com', helperMessage: 'Email verified' },
};

export const ErrorState = {
	name: 'Error',
	args: { state: 'error', label: 'Email', value: 'jdoe@', helperMessage: 'Enter a valid email address' },
	play: async ({ canvasElement }) => {
		const { root } = await shadowOf(canvasElement, 'ds-input');
		await expect(part(root, 'input')).toHaveAttribute('aria-invalid', 'true');
	},
};

export const Disabled = {
	args: { disabled: true, label: 'Username', placeholder: 'Not editable' },
	play: async ({ canvasElement }) => {
		const { root } = await shadowOf(canvasElement, 'ds-input');
		await expect(part(root, 'input')).toBeDisabled();
	},
};
