import "@karinmelissa/ds-icon";
import { Modal } from "./components/Modal";
export { Modal } from "./components/Modal";

if (!customElements.get("ds-modal")) customElements.define("ds-modal", Modal);
