// React 19 usage of the design system without wrappers: the tags are used directly and
// typed through each package's ./jsx export. `pnpm run check:jsx-types` must pass.
import type {} from "@karinmelissa/ds-button/jsx";
import type {} from "@karinmelissa/ds-checkbox/jsx";
import type {} from "@karinmelissa/ds-chip/jsx";
import type {} from "@karinmelissa/ds-input/jsx";
import type {} from "@karinmelissa/ds-select/jsx";
import type {} from "@karinmelissa/ds-alert/jsx";
import type {} from "@karinmelissa/ds-modal/jsx";

export function Form() {
  return (
    <form>
      <ds-input
        name="email"
        type="email"
        inputMode="email"
        autocomplete="email"
        autocapitalize="none"
        label="Email"
        required
        onds-input={(e) => e.detail.toUpperCase()}
      />
      <ds-input name="age" type="number" inputMode="numeric" autocapitalize="sentences" />
      <ds-button type="submit">Send</ds-button>
      <ds-checkbox name="terms" value="yes" onds-change={(e) => e.detail.checked === true} />
      <ds-select
        name="fruit"
        options={[{ value: "apple", label: "Apple" }]}
        onds-change={(e) => e.detail.label.length}
        onds-search={(e) => e.detail.query}
      />
      <ds-chip selected onds-click={(e) => !e.detail.selected}>
        Design
      </ds-chip>
      <ds-button variant="primary" size="md">
        Send
      </ds-button>
      <ds-alert type="success" title="Saved" closeButton onds-close={() => undefined} />
      <ds-modal title="Delete" open={false} onClose={() => undefined} />
    </form>
  );
}

export function Errors() {
  return (
    <>
      {/* @ts-expect-error: misspelled property */}
      <ds-select optionz={[]} />
      {/* @ts-expect-error: wrong union value */}
      <ds-button variant="ghost" />
      {/* @ts-expect-error: "latin" is not an HTML inputmode */}
      <ds-input inputMode="latin" />
      {/* @ts-expect-error: "image" is not a supported input type */}
      <ds-input type="image" />
      {/* @ts-expect-error: 3.0 renamed helperMessage to helperText */}
      <ds-input helperMessage="Hint" />
      {/* @ts-expect-error: 3.0 replaced error with state="error" */}
      <ds-select error />
      {/* @ts-expect-error: 3.0 renamed show to open */}
      <ds-alert show />
      {/* @ts-expect-error: 3.0 removed the 1.x event names */}
      <ds-checkbox onChangeCheckbox={() => undefined} />
      {/* @ts-expect-error: the detail of ds-change on ds-checkbox has no "label" */}
      <ds-checkbox onds-change={(e) => e.detail.label} />
    </>
  );
}
