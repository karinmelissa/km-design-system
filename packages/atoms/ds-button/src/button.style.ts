import { getToken } from "./css/button.tokens";
import { getStateToken } from "./css/button.state.tokens";

/** The --ds-button--* tokens of one variant and state; the styles read them directly. */
export const customProperties = (variant: string, state: string) =>
  state != "default" ? getStateToken(variant, state) : getToken(variant);
