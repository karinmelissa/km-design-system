---
"@karinmelissa/ds-button": patch
"@karinmelissa/ds-checkbox": patch
"@karinmelissa/ds-chip": patch
"@karinmelissa/ds-input": patch
"@karinmelissa/ds-select": patch
"@karinmelissa/ds-alert": patch
"@karinmelissa/ds-modal": patch
---

Custom elements are only registered if the tag name is still free, so loading a package twice (two copies in a bundle, micro-frontends) no longer throws `NotSupportedError`.
