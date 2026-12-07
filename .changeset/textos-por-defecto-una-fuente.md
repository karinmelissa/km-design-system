---
"@karinmelissa/ds-checkbox": patch
"@karinmelissa/ds-input": patch
"@karinmelissa/ds-select": patch
"@karinmelissa/ds-alert": patch
"@karinmelissa/ds-modal": patch
---

Built-in texts live in one place: when a text prop is set to an empty string, the component
falls back to the prop's default from `<Name>.type.ts` instead of a second copy of the text
in the view. No change in behaviour or in the texts.
