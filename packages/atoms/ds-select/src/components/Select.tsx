import {
  c,
  useRef,
  useProp,
  useEvent,
  useState,
  useEffect,
  useHost,
  useFormReset,
  type InferProps,
} from "atomico";
import { useFieldsetDisabled, useFormField } from "@karinmelissa/ds-core";
import { selectStyle } from "../css/select.style";
import { SelectT, type SelectOptionData } from "./Select.type";
import { useClickListenerEffect } from "./hooks";
import { SelectOption } from "./SelectOption";

export type SelectChangeDetail = { value: string; label: string };
export type SelectSearchDetail = { query: string };

/**
 * Whether the list can be anchored to the combobox with CSS anchor positioning
 * (top-layer popover that flips above when there is no room below). Otherwise
 * the list renders absolutely positioned under the combobox.
 */
export const canAnchor = (): boolean =>
  typeof CSS !== "undefined" &&
  typeof CSS.supports === "function" &&
  CSS.supports("anchor-name", "--ds-select--anchor") &&
  typeof HTMLElement !== "undefined" &&
  "showPopover" in HTMLElement.prototype;

/**
 * Select / combobox following the ARIA APG combobox pattern: the chosen option is
 * derived from `value` + `options`, events fire only on user action, and the
 * active option is exposed with `aria-activedescendant` while focus stays on the
 * combobox. Form-associated: submits `name=value`, restores its initial value on
 * form reset, follows a disabled fieldset and reports `required`. KM anatomy, shared
 * with ds-input: the label above, a 44 px box on surface-raised, the helper text below.
 *
 * @cssprop --ds-select--width - Width of the field (default: 320px)
 * @cssprop --ds-select--background - Box background (default: --ds-color-surface-raised)
 * @cssprop --ds-select--border-color - Box border (default: --ds-color-border-control)
 * @cssprop --ds-select--border-width - Box and list border width (default: --ds-border-width)
 * @cssprop --ds-select--radius - Box corner radius (default: --ds-radius-control)
 * @cssprop --ds-select--text-color - Chosen option and options (default: --ds-color-text-primary)
 * @cssprop --ds-select--label-color - Label (default: --ds-color-text-primary)
 * @cssprop --ds-select--helper-color - Helper text (default: --ds-color-text-secondary)
 * @cssprop --ds-select--list-background - Options list (default: --ds-color-surface-raised)
 * @cssprop --ds-select--option-background-hover - Hovered and active option (default: --ds-color-surface-band)
 */
function SelectView({
  disabled,
  ariaLabel,
  helperText,
  value,
  label,
  isOpen,
  required,
  state,
  options,
  isFilterable,
  placeholder,
  variant,
  requiredMessage,
}: InferProps<typeof SelectT>) {
  const host = useHost();
  const internals = useFormField();
  const inputRef = useRef<HTMLInputElement>();
  const listRef = useRef<HTMLUListElement>();
  const [, setValue] = useProp<string>("value");
  const [, setIsOpen] = useProp<boolean>("isOpen");
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(-1);
  const [anchored] = useState(canAnchor);
  const fieldsetDisabled = useFieldsetDisabled();
  const isDisabled = Boolean(disabled || fieldsetDisabled);

  const eventInit = { bubbles: true, composed: true };
  const dispatchChange = useEvent<SelectChangeDetail>("ds-change", eventInit);
  const dispatchSearch = useEvent<SelectSearchDetail>("ds-search", eventInit);

  const all: SelectOptionData[] = Array.isArray(options) ? options : [];
  const isNumber = variant === "number";
  const chosen = all.find((option) => option.value === value);
  const needle = query.toLowerCase();
  const visible =
    isFilterable && needle
      ? all.filter((option) => {
          const text = option.label.toLowerCase();
          return isNumber ? text.startsWith(needle) : text.includes(needle);
        })
      : all;
  const active = activeIndex >= 0 && activeIndex < visible.length ? activeIndex : -1;
  const chosenIndex = visible.findIndex((option) => option.value === value);
  // select-only: opening highlights the chosen option or the first one; filterable waits for typing
  const startIndex = chosenIndex >= 0 ? chosenIndex : isFilterable ? -1 : 0;

  const open = (index: number) => {
    if (isDisabled) return;
    setIsOpen(true);
    setActiveIndex(index);
  };

  const close = () => {
    setIsOpen(false);
    setActiveIndex(-1);
    setQuery("");
  };

  const pick = (option: SelectOptionData) => {
    const changed = option.value !== value;
    setValue(option.value);
    close();
    if (!changed) return;
    const detail = { value: option.value, label: option.label };
    dispatchChange(detail);
  };

  // Value to restore on form reset: the first value, set or preselected
  const [initialValue] = useState(
    () =>
      value ||
      (Array.isArray(options) ? options.find((option) => option.selected)?.value : "") ||
      "",
  );
  useFormReset(() => {
    setValue(initialValue);
    close();
  });

  useEffect(() => {
    internals.setFormValue(value || null);
    if (required && !value) {
      internals.setValidity(
        { valueMissing: true },
        requiredMessage || SelectT.requiredMessage.value(),
        inputRef.current,
      );
    } else {
      internals.setValidity({});
    }
  }, [value, required, requiredMessage]);

  // An option marked `selected` sets the initial value, as a default, without an event
  useEffect(() => {
    if (value) return;
    const preselected = all.find((option) => option.selected);
    if (preselected) setValue(preselected.value);
  }, [options]);

  // Top-layer popover follows `isOpen` (also when the consumer sets it)
  useEffect(() => {
    const list = listRef.current;
    if (!anchored || !list) return;
    const shown = list.matches(":popover-open");
    if (isOpen && !shown) list.showPopover();
    else if (!isOpen && shown) list.hidePopover();
  }, [isOpen]);

  // Keep the active option visible when moving with the keyboard
  useEffect(() => {
    if (!isOpen || active < 0) return;
    listRef.current?.querySelector("[active]")?.scrollIntoView({ block: "nearest" });
  }, [active, isOpen]);

  useClickListenerEffect({
    isOpen: Boolean(isOpen),
    callback: (event) => {
      if (host.current && !event.composedPath().includes(host.current)) close();
    },
  });

  const toggle = () => {
    if (isDisabled) return;
    if (isOpen) {
      if (!isFilterable) close();
    } else open(startIndex);
  };

  const onKeyDown = (event: KeyboardEvent) => {
    if (isDisabled) return;
    const last = visible.length - 1;
    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();
        if (!isOpen) open(chosenIndex >= 0 ? chosenIndex : 0);
        else setActiveIndex(Math.min(active + 1, last));
        break;
      case "ArrowUp":
        event.preventDefault();
        if (!isOpen) open(chosenIndex >= 0 ? chosenIndex : last);
        else setActiveIndex(active <= 0 ? 0 : active - 1);
        break;
      case "Home":
      case "End":
        if (!isOpen || isFilterable) return;
        event.preventDefault();
        setActiveIndex(event.key === "Home" ? 0 : last);
        break;
      case " ":
        if (isFilterable) return;
        event.preventDefault();
        if (isOpen && active >= 0) pick(visible[active]);
        else if (!isOpen) open(startIndex);
        break;
      case "Enter":
        event.preventDefault();
        if (!isOpen) open(startIndex);
        else if (active >= 0) pick(visible[active]);
        break;
      case "Escape":
        if (!isOpen) return;
        event.preventDefault();
        close();
        break;
      case "Tab":
        if (isOpen) close();
        break;
    }
  };

  const onInput = (event: Event) => {
    const next = (event.target as HTMLInputElement).value;
    setQuery(next);
    if (!isOpen) setIsOpen(true);
    // list autocomplete with automatic selection: Enter picks the first match
    setActiveIndex(next ? 0 : -1);
    dispatchSearch({ query: next });
  };

  // Numeric variant: digits only, and never above the largest option
  const onBeforeInput = (event: InputEvent) => {
    if (!isNumber || !event.data) return;
    if (!/^\d+$/.test(event.data)) {
      event.preventDefault();
      return;
    }
    const numbers = all.map((option) => Number(option.label)).filter((n) => !Number.isNaN(n));
    if (numbers.length === 0) return;
    const input = event.target as HTMLInputElement;
    const start = input.selectionStart ?? input.value.length;
    const end = input.selectionEnd ?? input.value.length;
    const next = input.value.slice(0, start) + event.data + input.value.slice(end);
    if (Number(next) > Math.max(...numbers)) event.preventDefault();
  };

  const shownText = chosen?.label ?? placeholder;
  const listId = "select-options";

  return (
    <host shadowDom>
      {label && label.length > 0 && (
        <label className="label" htmlFor="select-input">
          {label}
        </label>
      )}
      <div className="input-wrapper">
        <input
          ref={inputRef}
          id="select-input"
          role="combobox"
          aria-label={label ? undefined : ariaLabel || undefined}
          aria-expanded={isOpen ? "true" : "false"}
          aria-controls={listId}
          aria-haspopup="listbox"
          aria-autocomplete={isFilterable ? "list" : undefined}
          aria-activedescendant={isOpen && active >= 0 ? `ds-select-option-${active}` : undefined}
          aria-describedby={helperText ? "select-helper" : undefined}
          aria-required={required ? "true" : undefined}
          aria-invalid={state === "error" ? "true" : undefined}
          disabled={isDisabled}
          className={`${isOpen ? "isOpen " : ""}${chosen ? "has-value" : ""}`}
          type={isFilterable ? "text" : "button"}
          inputmode={isNumber ? "numeric" : "text"}
          pattern={isNumber && isFilterable ? "[0-9]*" : undefined}
          autocomplete="off"
          onbeforeinput={onBeforeInput}
          onkeydown={onKeyDown}
          oninput={onInput}
          onclick={toggle}
          placeholder={isFilterable ? shownText : placeholder}
          value={isFilterable ? query : shownText}
          required={required}
        />
        <ds-icon
          class="icon"
          name="chevron-down"
          size={20}
          style={isOpen ? "transform: rotate(180deg)" : ""}
          onclick={toggle}
        ></ds-icon>
        <ul
          ref={listRef}
          id={listId}
          role="listbox"
          aria-label={label || ariaLabel || undefined}
          popover={anchored ? "manual" : undefined}
          className={`options-list ${anchored ? "anchored" : "fallback"}${isOpen ? " open" : ""}`}
        >
          {visible.map((option, index) => (
            <SelectOption
              id={`ds-select-option-${index}`}
              value={option.value}
              selected={option.value === value}
              active={index === active}
              onds-option-click={() => pick(option)}
            >
              {option.label}
            </SelectOption>
          ))}
        </ul>
      </div>
      {helperText && helperText.length > 0 && (
        <span id="select-helper" className="helper-text">
          {helperText}
        </span>
      )}
    </host>
  );
}

export const Select = c(SelectView, {
  props: SelectT,
  styles: [selectStyle],
  form: true,
});
