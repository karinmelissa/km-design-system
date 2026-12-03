---
"@karinmelissa/ds-tokens": minor
"@karinmelissa/ds-button": minor
"@karinmelissa/ds-checkbox": minor
"@karinmelissa/ds-chip": minor
"@karinmelissa/ds-input": minor
"@karinmelissa/ds-select": minor
"@karinmelissa/ds-alert": minor
"@karinmelissa/ds-modal": minor
---

Package hygiene:

- `exports` only list files that are actually published; stale `./dist/*`, `index2` and test entries were removed, and the `ds-modal` `./components/Modal` path now matches the real file name (it failed on case-sensitive file systems).
- Every package declares `files`, so only `lib`, `types` and `wrapper` are published.
- `ds-chip`, `ds-input`, `ds-select`, `ds-alert` and `ds-modal` now declare `"type": "module"` (they already shipped ESM).
- `ds-tokens` now publishes the `v2/` token files it exports; the `./jsTokens` export, whose file was never generated, was removed.
- `ds-alert`: fixed the `--ds-globals-color-neutrals-20` token name in the source (font and close icon colours).
- `ds-input`: `value` is no longer reflected as a host attribute, so typed text (including passwords) is not exposed in the DOM.
