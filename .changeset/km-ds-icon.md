---
"@karinmelissa/ds-icon": major
---

KM 1.0: line icons. Every icon is now a stroked path on a 24 × 24 grid (`fill="none"`, `stroke="currentColor"`) that takes the active KM style's line: `--ds-icon-stroke`, `--ds-icon-cap` and `--ds-icon-join` (Terminal 1.5 square miter, Groovy 2 round round, Tech 1.25, Andalusian 1.5), the same width at every size (`vector-effect: non-scaling-stroke`).

- The set is KM's 35 icons plus `success` and `eye-off` (37). The 3.x names (`close`, `eye`, `eye-off`, `chevron-down`, `success`, `error`, `warning`, `info`) keep working, redrawn: `info` and `success` are circles, `warning` a triangle, `error` a square.
- New public custom property `--ds-icon--stroke-width` (default: the style's `--ds-icon-stroke`).

**Breaking:** icons are stroked, not filled. CSS that set `fill` on `ds-icon::part(svg)` must set `stroke` (or `--ds-icon--color`) instead.
