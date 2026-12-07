# @karinmelissa/ds-loader

## 1.0.0

### Major Changes

- 3cfbdca: New package (first version 1.0.0, KM wave 1): `<ds-loader>`, a loading indicator made of the KM
  brand pieces, all in CSS.
  
  - `variant`: `bar` (default: the three accent segments light up in turn), `composition` (square,
    sun, quarter circle and block pulse clockwise), `console` (`$ <label>` with a character spinner)
    and `progress` (determinate, with `value`/`max` and the percentage).
  - Indeterminate variants are a `role="status"` region named by `label` («Cargando»), present from
    the start so the label is announced when it appears; `progress` is a `role="progressbar"`.
  - `delay` (default 300 ms): KM shows a loader only for waits longer than that.
  - Under `prefers-reduced-motion` nothing moves and a static state shows.
