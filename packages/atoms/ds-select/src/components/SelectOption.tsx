import { Host, Props, c, css, useEvent } from 'atomico';

/**
 * One option of ds-select. Rendered by ds-select from its `options`; `active` marks
 * the option highlighted with the keyboard (referenced by `aria-activedescendant`).
 */
function SelectOptionComponent({
	selected,
	label
}: Props<typeof SelectOptionComponent.props>): Host<{
	onOptionClick: Event;
}> {
	const dispatchOptionClick = useEvent('OptionClick', {
		bubbles: true,
		composed: true
	});
	return (
		<host
			shadowDom
			role="option"
			aria-selected={selected ? 'true' : 'false'}
			// keep focus on the combobox while the pointer picks an option
			onmousedown={(event: MouseEvent) => event.preventDefault()}
			onclick={(event: Event) => {
				event.stopPropagation();
				dispatchOptionClick();
			}}
		>
			<slot></slot>
			{label}
		</host>
	);
}

SelectOptionComponent.props = {
	key: { type: String, reflect: true, value: '' },
	value: { type: String, reflect: true, value: '' },
	label: { type: String, reflect: true, value: '' },
	selected: { type: Boolean, reflect: true, value: false },
	active: { type: Boolean, reflect: true, value: false }
};

SelectOptionComponent.styles = css`
	:host {
		display: block;
		font: var(--ds-select-options-font);
		letter-spacing: 0rem;
		text-align: left;
		padding: 8px 16px;
		background: var(--ds-select-option-background-color);
		cursor: pointer;
	}
	:host(:hover),
	:host([active]) {
		background-color: var(--ds-select-option-background-color-hover);
	}
	:host([active]) {
		outline: 2px solid var(--ds-select-input-border-color-focus);
		outline-offset: -2px;
	}
`;

export const SelectOption = c(SelectOptionComponent);
if (!customElements.get('ds-select-option')) customElements.define('ds-select-option', SelectOption);
