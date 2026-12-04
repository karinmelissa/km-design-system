import { c, useRef, useProp, useEvent, useState, useEffect, useHost } from 'atomico';
import type { Props, Host } from 'atomico';
import { selectHostVartStyle, selectStyle } from '../css/select.style';
import { SelectT, type SelectOptionData } from './Select.type';
import { useClickListenerEffect } from './hooks';
import { SelectOption } from './SelectOption';

/**
 * Whether the list can be anchored to the combobox with CSS anchor positioning
 * (top-layer popover that flips above when there is no room below). Otherwise
 * the list renders absolutely positioned under the combobox.
 */
export const canAnchor = (): boolean =>
	typeof CSS !== 'undefined' &&
	typeof CSS.supports === 'function' &&
	CSS.supports('anchor-name', '--ds-select-anchor') &&
	typeof HTMLElement !== 'undefined' &&
	'showPopover' in HTMLElement.prototype;

/**
 * Select / combobox following the ARIA APG combobox pattern: the chosen option is
 * derived from `value` + `options`, events fire only on user action, and the
 * active option is exposed with `aria-activedescendant` while focus stays on the
 * combobox.
 */
function SelectComponent({
	disabled,
	ariaLabel,
	helperText,
	value,
	label,
	isOpen,
	required,
	error,
	options,
	isFilterable,
	placeholder,
	variant
}: Props<typeof SelectComponent.props>): Host<{
	onChangeSelect: CustomEvent<{ value: string; label: string }>;
	onSearchSelect: CustomEvent<{ query: string }>;
}> {
	const host = useHost();
	const listRef = useRef<HTMLUListElement>();
	const [, setValue] = useProp<string>('value');
	const [, setIsOpen] = useProp<boolean>('isOpen');
	const [query, setQuery] = useState('');
	const [activeIndex, setActiveIndex] = useState(-1);
	const [anchored] = useState(canAnchor);

	const dispatchChange = useEvent<{ value: string; label: string }>('ChangeSelect', {
		bubbles: true,
		composed: true
	});
	const dispatchSearch = useEvent<{ query: string }>('SearchSelect', {
		bubbles: true,
		composed: true
	});

	const all: SelectOptionData[] = Array.isArray(options) ? options : [];
	const isNumber = variant === 'number';
	const chosen = all.find((option) => option.value === value);
	const needle = query.toLowerCase();
	const visible =
		isFilterable && needle
			? all.filter((option) => {
					const text = option.label.toLowerCase();
					return isNumber ? text.startsWith(needle) : text.includes(needle);
				})
			: all;
	const active = activeIndex >= 0 && activeIndex < visible.length ? activeIndex : -1;
	const chosenIndex = visible.findIndex((option) => option.value === value);
	// select-only: opening highlights the chosen option or the first one; filterable waits for typing
	const startIndex = chosenIndex >= 0 ? chosenIndex : isFilterable ? -1 : 0;

	const open = (index: number) => {
		if (disabled) return;
		setIsOpen(true);
		setActiveIndex(index);
	};

	const close = () => {
		setIsOpen(false);
		setActiveIndex(-1);
		setQuery('');
	};

	const pick = (option: SelectOptionData) => {
		const changed = option.value !== value;
		setValue(option.value);
		close();
		if (changed) dispatchChange({ value: option.value, label: option.label });
	};

	// An option marked `selected` sets the initial value, as a default, without an event
	useEffect(() => {
		if (value) return;
		const preselected = all.find((option) => option.selected);
		if (preselected) setValue(preselected.value);
	}, [options]);

	// Top-layer popover follows `isOpen` (also when the consumer sets it)
	useEffect(() => {
		const list = listRef.current;
		if (!anchored || !list) return;
		const shown = list.matches(':popover-open');
		if (isOpen && !shown) list.showPopover();
		else if (!isOpen && shown) list.hidePopover();
	}, [isOpen]);

	// Keep the active option visible when moving with the keyboard
	useEffect(() => {
		if (!isOpen || active < 0) return;
		listRef.current?.querySelector('[active]')?.scrollIntoView({ block: 'nearest' });
	}, [active, isOpen]);

	useClickListenerEffect({
		isOpen: Boolean(isOpen),
		callback: (event) => {
			if (host.current && !event.composedPath().includes(host.current)) close();
		}
	});

	const toggle = () => {
		if (disabled) return;
		if (isOpen) {
			if (!isFilterable) close();
		} else open(startIndex);
	};

	const onKeyDown = (event: KeyboardEvent) => {
		if (disabled) return;
		const last = visible.length - 1;
		switch (event.key) {
			case 'ArrowDown':
				event.preventDefault();
				if (!isOpen) open(chosenIndex >= 0 ? chosenIndex : 0);
				else setActiveIndex(Math.min(active + 1, last));
				break;
			case 'ArrowUp':
				event.preventDefault();
				if (!isOpen) open(chosenIndex >= 0 ? chosenIndex : last);
				else setActiveIndex(active <= 0 ? 0 : active - 1);
				break;
			case 'Home':
			case 'End':
				if (!isOpen || isFilterable) return;
				event.preventDefault();
				setActiveIndex(event.key === 'Home' ? 0 : last);
				break;
			case ' ':
				if (isFilterable) return;
				event.preventDefault();
				if (isOpen && active >= 0) pick(visible[active]);
				else if (!isOpen) open(startIndex);
				break;
			case 'Enter':
				event.preventDefault();
				if (!isOpen) open(startIndex);
				else if (active >= 0) pick(visible[active]);
				break;
			case 'Escape':
				if (!isOpen) return;
				event.preventDefault();
				close();
				break;
			case 'Tab':
				if (isOpen) close();
				break;
		}
	};

	const onInput = (event: Event) => {
		const next = (event.target as HTMLInputElement).value;
		setQuery(next);
		if (!isOpen) setIsOpen(true);
		// list autocomplete with automatic selection: Enter picks the first match
		setActiveIndex(next ? 0 : -1);
		dispatchSearch({ query: next });
	};

	// Numeric variant: digits only, and never above the largest option
	const onBeforeInput = (event: InputEvent) => {
		if (!isNumber || !event.data) return;
		if (!/^\d+$/.test(event.data)) {
			event.preventDefault();
			return;
		}
		const numbers = all.map((option) => Number(option.label)).filter((n) => !Number.isNaN(n));
		if (numbers.length === 0) return;
		const input = event.target as HTMLInputElement;
		const start = input.selectionStart ?? input.value.length;
		const end = input.selectionEnd ?? input.value.length;
		const next = input.value.slice(0, start) + event.data + input.value.slice(end);
		if (Number(next) > Math.max(...numbers)) event.preventDefault();
	};

	const shownText = chosen?.label ?? placeholder;
	const listId = 'select-options';

	return (
		<host shadowDom>
			<div className="input-wrapper">
				{label && label.length > 0 && <label htmlFor="select-input">{label}</label>}
				<input
					id="select-input"
					role="combobox"
					aria-label={label ? undefined : ariaLabel}
					aria-expanded={isOpen ? 'true' : 'false'}
					aria-controls={listId}
					aria-haspopup="listbox"
					aria-autocomplete={isFilterable ? 'list' : undefined}
					aria-activedescendant={isOpen && active >= 0 ? `ds-select-option-${active}` : undefined}
					aria-describedby={helperText ? 'select-helper' : undefined}
					aria-required={required ? 'true' : undefined}
					aria-invalid={error ? 'true' : undefined}
					disabled={disabled}
					className={`${isOpen ? 'isOpen ' : ''}${chosen ? 'has-value' : ''}`}
					type={isFilterable ? 'text' : 'button'}
					inputmode={isNumber ? 'numeric' : 'text'}
					pattern={isNumber && isFilterable ? '[0-9]*' : undefined}
					autocomplete="off"
					onbeforeinput={onBeforeInput}
					onkeydown={onKeyDown}
					oninput={onInput}
					onclick={toggle}
					placeholder={isFilterable ? shownText : placeholder}
					value={isFilterable ? query : shownText}
					required={required}
				/>
				<svg
					class="icon"
					aria-hidden="true"
					style={isOpen ? 'transform: rotate(180deg)' : ''}
					onclick={toggle}
					width="12"
					height="8"
					viewBox="0 0 12 8"
					xmlns="http://www.w3.org/2000/svg"
				>
					<path
						d="M1.41 0.589844L6 5.16984L10.59 0.589844L12 1.99984L6 7.99984L0 1.99984L1.41 0.589844Z"
						fill="inherit"
					/>
				</svg>
				<ul
					ref={listRef}
					id={listId}
					role="listbox"
					aria-label={label || ariaLabel}
					popover={anchored ? 'manual' : undefined}
					className={`options-list ${anchored ? 'anchored' : 'fallback'}${isOpen ? ' open' : ''}`}
				>
					{visible.map((option, index) => (
						<SelectOption
							id={`ds-select-option-${index}`}
							value={option.value}
							selected={option.value === value}
							active={index === active}
							onOptionClick={() => pick(option)}
						>
							{option.label}
						</SelectOption>
					))}
				</ul>
			</div>
			{helperText && helperText.length > 0 && (
				<span id="select-helper" className="helper-text">
					{helperText}
				</span>
			)}
		</host>
	);
}

SelectComponent.props = SelectT;

SelectComponent.styles = [selectHostVartStyle, selectStyle];

export const Select = c(SelectComponent);
