import { Loader } from "./components/Loader";
export { Loader } from "./components/Loader";
export type { LoaderVariant } from "./components/Loader.type";

if (!customElements.get("ds-loader")) customElements.define("ds-loader", Loader);
