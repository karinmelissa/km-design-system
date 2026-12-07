import { Radio } from "./components/Radio";
import { RadioGroup } from "./components/RadioGroup";
export { Radio } from "./components/Radio";
export { RadioGroup } from "./components/RadioGroup";
export type { RadioGroupChangeDetail } from "./components/RadioGroup";

if (!customElements.get("ds-radio")) customElements.define("ds-radio", Radio);
if (!customElements.get("ds-radio-group")) customElements.define("ds-radio-group", RadioGroup);
