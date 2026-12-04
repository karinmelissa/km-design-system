import '@karinmelissa/ds-icon';
import { Alert } from "./components/Alert";
export { Alert } from "./components/Alert";

if (!customElements.get("ds-alert")) customElements.define("ds-alert", Alert);
