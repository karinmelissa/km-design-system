---
"@karinmelissa/ds-button": minor
"@karinmelissa/ds-modal": minor
---

Build toolchain update (Vite 7, @atomico/vite 3). `ds-button` and `ds-modal` now use the same build configuration as the other packages, so their CSS is minified like the rest. Their `./ds-button` and `./ds-modal` subpath exports are removed: they only re-imported the package's own modules and nothing used them. Import the package root (`@karinmelissa/ds-button`) or `./components/*` instead.
