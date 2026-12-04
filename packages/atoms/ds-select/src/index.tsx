import '@karinmelissa/ds-icon';
import { Select } from './components/Select';
export { Select } from './components/Select';
import './components/SelectOption';
export { SelectOption } from './components/SelectOption';
if (!customElements.get('ds-select')) customElements.define('ds-select', Select);
