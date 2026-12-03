---
"@karinmelissa/ds-button": minor
"@karinmelissa/ds-checkbox": minor
"@karinmelissa/ds-chip": minor
"@karinmelissa/ds-input": minor
"@karinmelissa/ds-select": minor
"@karinmelissa/ds-alert": minor
"@karinmelissa/ds-modal": minor
---

Every package now ships a Custom Elements Manifest (`custom-elements.json`, schema 2.1, referenced by the `customElements` field) with each element's attributes, properties, defaults, events, slots and CSS custom properties. IDEs, Storybook and AI tools can read the real API of the components. The outdated manifests of `ds-button` and `ds-modal` (old VS Code format describing props that no longer exist) are replaced.
