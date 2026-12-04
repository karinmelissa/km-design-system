import { type } from "atomico";
import { AutocapitalizeMode, AutocompleteMode, InputModeType, InputType } from "./types";

export const InputT = {
  /** Visible label (a `<label for>` of the inner field): it names the field. */
  label: {
    type: String,
    reflect: true,
    value: (): string => "",
  },
  /** Text below the field; it describes the field. */
  helperText: {
    type: String,
    reflect: true,
    value: (): string => "",
  },
  type: {
    type: String,
    reflect: true,
    value: (): InputType => "text",
  },
  state: {
    type: String,
    reflect: true,
    value: (): "default" | "error" | "success" => "default",
  },
  disabled: {
    type: Boolean,
    reflect: true,
    value: (): boolean => false,
  },
  placeholder: {
    type: String,
    reflect: true,
    value: (): string => "",
  },
  // `value` is intentionally NOT reflected: reflecting it would expose the
  // typed text (including passwords) as a host attribute in the light DOM.
  value: {
    type: String,
    value: (): string => "",
  },
  name: {
    type: String,
    reflect: true,
  },
  dirname: {
    type: String,
    reflect: true,
  },
  pattern: {
    type: String,
    reflect: true,
  },
  required: {
    type: Boolean,
    reflect: true,
  },
  readOnly: {
    type: Boolean,
    reflect: true,
  },
  autocomplete: {
    type: String,
    reflect: true,
    value: (): AutocompleteMode => "on",
  },
  autofocus: {
    type: Boolean,
    reflect: true,
  },
  maxLength: {
    type: Number,
    reflect: true,
  },
  minLength: {
    type: Number,
    reflect: true,
  },
  size: {
    type: Number,
    reflect: true,
  },
  autocapitalize: {
    type: String,
    reflect: true,
    value: (): AutocapitalizeMode => "on",
  },
  inputMode: {
    type: type<InputModeType>(String),
    reflect: true,
  },
  spellcheck: {
    type: Boolean,
    reflect: true,
  },
  /** Accessible name of the password toggle while the password is hidden (2.x default: Spanish). */
  showPasswordLabel: {
    type: String,
    value: (): string => "Mostrar contraseña",
  },
  /** Accessible name of the password toggle while the password is visible (2.x default: Spanish). */
  hidePasswordLabel: {
    type: String,
    value: (): string => "Ocultar contraseña",
  },
};
