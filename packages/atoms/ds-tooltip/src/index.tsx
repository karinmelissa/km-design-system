import { Tooltip } from "./components/Tooltip";
export { Tooltip } from "./components/Tooltip";
export type { TooltipPlacement } from "./components/Tooltip.type";

if (!customElements.get("ds-tooltip")) customElements.define("ds-tooltip", Tooltip);
