import { html } from 'atomico';
import { fixture } from 'atomico/test-dom';
import { Checkbox } from '../index';
import { describe, test, expect } from 'vitest';

describe('Checkbox', () => {
	test('renders with default props', async () => {
		const el = await fixture(html`<${Checkbox}></${Checkbox}>`);
		await el.mounted;

		expect(el).to.have.property('checked').to.equal(false);
		expect(el).to.have.property('disabled').to.equal(false);
		expect(el).to.have.property('indeterminate').to.equal(false);
		expect(el).to.have.property('label').to.equal('');
		expect(el).to.have.property('helperText').to.equal('');
		expect(el).to.have.property('labelPosition').to.equal('right');
	});

	test('reflects checked as attribute', async () => {
		const el = await fixture(html`<${Checkbox} checked />`);
		await el.updated;

		expect(el).to.have.property('checked').to.equal(true);
		expect(el.getAttribute('checked')).not.to.be.null;
	});

	test('reflects disabled as attribute', async () => {
		const el = await fixture(html`<${Checkbox} disabled />`);
		await el.updated;

		expect(el).to.have.property('disabled').to.equal(true);
	});

	test('reflects indeterminate as attribute', async () => {
		const el = await fixture(html`<${Checkbox} indeterminate />`);
		await el.updated;

		expect(el).to.have.property('indeterminate').to.equal(true);
	});

	test('reflects labelPosition as attribute', async () => {
		const el = await fixture(html`<${Checkbox} label-position="left" />`);
		await el.updated;

		expect(el).to.have.property('labelPosition').to.equal('left');
	});

	test('updates checked reactively', async () => {
		const el = await fixture(html`<${Checkbox} />`);
		await el.updated;

		el.checked = true;
		await el.updated;

		expect(el).to.have.property('checked').to.equal(true);
	});

	test('toggles checked on click', async () => {
		const el = await fixture(html`<${Checkbox} />`);
		await el.mounted;

		el.shadowRoot.querySelector('.ds-checkbox-wrapper').click();
		await el.updated;

		expect(el).to.have.property('checked').to.equal(true);
	});

	test('clears indeterminate on click and sets checked true', async () => {
		const el = await fixture(html`<${Checkbox} indeterminate />`);
		await el.mounted;

		el.shadowRoot.querySelector('.ds-checkbox-wrapper').click();
		await el.updated;

		expect(el).to.have.property('indeterminate').to.equal(false);
		expect(el).to.have.property('checked').to.equal(true);
	});

	test('does not toggle when disabled', async () => {
		const el = await fixture(html`<${Checkbox} disabled />`);
		await el.mounted;

		el.shadowRoot.querySelector('.ds-checkbox-wrapper').click();
		await el.updated;

		expect(el).to.have.property('checked').to.equal(false);
	});

	describe("teclado y accesibilidad", () => {
		const wrapper = (el: any) => el.shadowRoot.querySelector(".ds-checkbox-wrapper");
		const key = (el: any, k: string) =>
			wrapper(el).dispatchEvent(new KeyboardEvent("keydown", { key: k, bubbles: true, cancelable: true }));

		test("Espacio y Enter alternan checked; otras teclas no", async () => {
			const el: any = await fixture(html`<${Checkbox} />`);
			await el.mounted;
			key(el, " ");
			await el.updated;
			expect(el.checked).toBe(true);
			key(el, "Enter");
			await el.updated;
			expect(el.checked).toBe(false);
			key(el, "a");
			await el.updated;
			expect(el.checked).toBe(false);
		});

		test("expone aria-checked true/false/mixed y aria-disabled", async () => {
			const el: any = await fixture(html`<${Checkbox} />`);
			await el.mounted;
			expect(wrapper(el).getAttribute("role")).toBe("checkbox");
			expect(wrapper(el).getAttribute("aria-checked")).toBe("false");
			el.checked = true;
			await el.updated;
			expect(wrapper(el).getAttribute("aria-checked")).toBe("true");
			el.indeterminate = true;
			await el.updated;
			expect(wrapper(el).getAttribute("aria-checked")).toBe("mixed");
			el.disabled = true;
			await el.updated;
			expect(wrapper(el).getAttribute("aria-disabled")).toBe("true");
			expect(wrapper(el).getAttribute("tabindex")).toBe("-1");
		});

		test("renderiza etiqueta, texto de ayuda y posición izquierda", async () => {
			const el: any = await fixture(html`<${Checkbox} label="Acepto" helper-text="Obligatorio" label-position="left" />`);
			await el.mounted;
			expect(el.shadowRoot.querySelector(".ds-checkbox-label").textContent).toBe("Acepto");
			expect(el.shadowRoot.querySelector(".ds-checkbox-helper").textContent).toBe("Obligatorio");
			expect(wrapper(el).classList.contains("label-left")).toBe(true);
		});

		test("emite ChangeCheckbox con checked, value y name", async () => {
			const el: any = await fixture(html`<${Checkbox} name="terms" value="yes" />`);
			await el.mounted;
			let detail: any = null;
			el.addEventListener("ChangeCheckbox", (e: CustomEvent) => (detail = e.detail));
			wrapper(el).click();
			await el.updated;
			expect(detail).toEqual({ checked: true, value: "yes", name: "terms" });
		});
	});
});
