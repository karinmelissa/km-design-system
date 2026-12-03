import { Button } from "./components/Button";
export { Button } from "./components/Button";

if (!customElements.get("ds-button")) customElements.define("ds-button", Button);


