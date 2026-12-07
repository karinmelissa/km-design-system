import { Switch } from "./components/Switch";
export { Switch } from "./components/Switch";
export type { SwitchChangeDetail } from "./components/Switch";

if (!customElements.get("ds-switch")) customElements.define("ds-switch", Switch);
