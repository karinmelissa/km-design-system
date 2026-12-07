import { Avatar } from "./components/Avatar";
export { Avatar } from "./components/Avatar";

if (!customElements.get("ds-avatar")) customElements.define("ds-avatar", Avatar);
