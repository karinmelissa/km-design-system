import "@karinmelissa/ds-icon";
import { Checkbox } from "./components/Checkbox";
export { Checkbox } from "./components/Checkbox";

if (!customElements.get("ds-checkbox")) customElements.define("ds-checkbox", Checkbox);
