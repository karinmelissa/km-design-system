import { Badge } from "./components/Badge";
export { Badge } from "./components/Badge";
export type { BadgeVariant } from "./components/Badge.type";

if (!customElements.get("ds-badge")) customElements.define("ds-badge", Badge);
