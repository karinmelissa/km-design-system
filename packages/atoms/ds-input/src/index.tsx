import '@karinmelissa/ds-icon';
import { Input } from "./components/Input";
export { Input } from "./components/Input";

if (!customElements.get("ds-input")) customElements.define("ds-input", Input);
