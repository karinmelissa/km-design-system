import { Host, Props, c, css, useEffect, useEvent, useRef } from 'atomico';
function SelectOptionComponent({
	selected,
	label,
}: Props<typeof SelectOptionComponent.props>): Host<{
	onOptionClick: Event;
}> {
	const slotRef = useRef();
	const dispatchEventChange = useEvent('OptionClick', {
		bubbles: true,
		composed: true,
	});
	const handleClick = (e: Event) => {
		e.stopPropagation();
		dispatchEventChange();
	};
	useEffect(() => {
		if (selected) {
			dispatchEventChange();
		}
	}, []);
	return (
		<host
			shadowDom
			role="option"
			aria-selected={selected ? 'true' : 'false'}
			onclick={(e) => handleClick(e)}
		>
			<slot ref={slotRef}></slot> {label}
		</host>
	);
}
SelectOptionComponent.props = {
	key: { type: String, reflect: true, value: '' },
	value: { type: String, reflect: true, value: '' },
	label: { type: String, reflect: true, value: '' },
	selected: { type: Boolean, reflect: true, value: false },
};
SelectOptionComponent.styles = css`
	:host {
		display: list-item;
		list-style-type: disc; /* Use disc bullets, similar to an unordered list */
		text-align: -webkit-match-parent;
		//styleName: global/text/medium/regular;
		font: var(--ds-select-options-font);
		letter-spacing: 0rem;
		text-align: left;
		padding: 8px 16px;
		background: var(--ds-select-option-background-color);
		cursor: pointer;
	}
	:host(:hover) {
		background-color: var(--ds-select-option-background-color-hover);
	}
`;
export const SelectOption = c(SelectOptionComponent);
if (!customElements.get('ds-select-option')) customElements.define('ds-select-option', SelectOption);
