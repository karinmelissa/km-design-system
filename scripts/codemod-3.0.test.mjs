// pnpm run test:scripts (node --test on scripts/*.test.mjs)
import { test } from "node:test";
import assert from "node:assert/strict";
import { transform } from "./codemod-3.0.mjs";

test("renames the 1.x events in strings, React handlers and Vue listeners", () => {
  const { text } = transform(
    [
      `el.addEventListener('ChangeSelect', on);`,
      `el.addEventListener("CloseAlert", on);`,
      `<ds-chip onClickChip={toggle} />`,
      `<ds-input @OnInput="save" />`,
    ].join("\n"),
  );
  assert.equal(
    text,
    [
      `el.addEventListener('ds-change', on);`,
      `el.addEventListener("ds-close", on);`,
      `<ds-chip onds-click={toggle} />`,
      `<ds-input @ds-input="save" />`,
    ].join("\n"),
  );
});

test("leaves names that only contain a 1.x name alone", () => {
  const source = `const handleOnChange = () => {}; const label = "OnChange event";`;
  assert.equal(transform(source).text, source);
});

test("renames the props", () => {
  const { text } = transform(
    [
      `<ds-input helperMessage="Hint" />`,
      `<ds-input helper-message="Hint"></ds-input>`,
      `<ds-alert type="info" show></ds-alert>`,
      `<ds-alert :show="visible"></ds-alert>`,
      `<ds-select error label="Fruit"></ds-select>`,
      `<ds-select error={hasError} />`,
      `<div show error></div>`,
    ].join("\n"),
  );
  assert.equal(
    text,
    [
      `<ds-input helperText="Hint" />`,
      `<ds-input helper-text="Hint"></ds-input>`,
      `<ds-alert type="info" open></ds-alert>`,
      `<ds-alert :open="visible"></ds-alert>`,
      `<ds-select state="error" label="Fruit"></ds-select>`,
      `<ds-select state={(hasError) ? "error" : "default"} />`,
      `<div show error></div>`,
    ].join("\n"),
  );
});

test("renames the component tokens and keeps the 3.0 ones", () => {
  const { text } = transform(
    `ds-chip { --ds-chips-background: red; }\n` +
      `ds-select { --ds-select-label-color: blue; --ds-select--helper-color: x; }\n` +
      `ds-input { --ds-input-text-color: green; --ds-input--height: 40px; }`,
  );
  assert.equal(
    text,
    `ds-chip { --ds-chip--background: red; }\n` +
      `ds-select { --ds-select--label-color: blue; --ds-select--helper-color: x; }\n` +
      `ds-input { --ds-input--text-color: green; --ds-input--height: 40px; }`,
  );
});

test("warns about what it cannot rewrite", () => {
  const { warnings, changes } = transform(
    [
      `alert.show = false;`,
      `<ds-input inputId="email" />`,
      `<ds-button name="go">Go</ds-button>`,
      `import { AlertT } from "@karinmelissa/ds-alert/components/Alert.type";`,
      `import type {} from "@karinmelissa/ds-alert/jsx";`,
    ].join("\n"),
  );
  assert.equal(changes, 0);
  assert.deepEqual(
    warnings.map((w) => w.split(":")[0]),
    ["line 1", "line 2", "line 3", "line 4"],
  );
});
