import { c, useProp, useEvent, type InferProps } from 'atomico';
import { chipStyle } from '../css/chip.style';
import { ChipPropsType } from './Chip.type';

export type ChipClickDetail = { selected: boolean };

/** Toggleable chip for filters and selections; dispatches `ds-click` with the new state. */
function ChipView({ selected, disabled, ariaLabel }: InferProps<typeof ChipPropsType>) {
	const [, setSelected] = useProp<boolean>('selected');
	const dispatchClick = useEvent<ChipClickDetail>('ds-click', { bubbles: true, composed: true });
	/** @deprecated 1.x name, dispatched until 3.0 */
	const dispatchLegacyClick = useEvent<ChipClickDetail>('ClickChip', { bubbles: true, composed: true });

	const toggle = (e: Event) => {
		e.stopPropagation();
		if (disabled) return;
		const next = !selected;
		setSelected(next);
		dispatchClick({ selected: next });
		dispatchLegacyClick({ selected: next });
	};

	const handleKeyDown = (e: KeyboardEvent) => {
		if (e.key === 'Enter' || e.key === ' ') {
			e.preventDefault();
			toggle(e);
		}
	};

	return (
		<host shadowDom>
			<div
				className={
					'ds-chip-wrapper' +
					(!disabled && selected ? ' selected' : '') +
					(disabled ? ' disabled' : '')
				}
				role="button"
				tabindex={disabled ? '-1' : '0'}
				aria-pressed={selected ? 'true' : 'false'}
				aria-disabled={disabled ? 'true' : undefined}
				aria-label={ariaLabel || undefined}
				onclick={toggle}
				onkeydown={handleKeyDown}
			>
				<slot className="ds-chip-slot-icon" name="icon"></slot>
				<slot className="ds-chip-slot-label"></slot>
				<div
					className="ds-chip-x-button"
					style={{ display: selected ? 'flex' : 'none' }}
					aria-hidden="true"
				>
					<svg
						xmlns="http://www.w3.org/2000/svg"
						width="16"
						height="16"
						viewBox="0 0 16 16"
					>
						<g clip-path="url(#clip0_2361_3585)">
							<path
								d="M12.6663 4.2735L11.7263 3.3335L7.99967 7.06016L4.27301 3.3335L3.33301 4.2735L7.05967 8.00016L3.33301 11.7268L4.27301 12.6668L7.99967 8.94016L11.7263 12.6668L12.6663 11.7268L8.93967 8.00016L12.6663 4.2735Z"
								fill="currentColor"
							/>
						</g>
						<defs>
							<clipPath id="clip0_2361_3585">
								<rect width="16" height="16" fill="currentColor" />
							</clipPath>
						</defs>
					</svg>
				</div>
			</div>
		</host>
	);
}

export const Chip = c(ChipView, { props: ChipPropsType, styles: [chipStyle] });
