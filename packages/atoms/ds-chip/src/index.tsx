import '@karinmelissa/ds-icon';
import { Chip } from "./components/Chip";
export { Chip } from "./components/Chip";
if (!customElements.get("ds-chip")) customElements.define("ds-chip", Chip);
