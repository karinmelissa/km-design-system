import { Icon } from "./components/Icon";
export { Icon } from "./components/Icon";
export { icons, iconNames, type IconName } from "./components/icons";

if (!customElements.get("ds-icon")) customElements.define("ds-icon", Icon);
