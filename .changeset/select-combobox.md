---
"@karinmelissa/ds-select": minor
---

ds-select reescrito por dentro siguiendo el patrón combobox de ARIA APG. Las props, atributos y slots no cambian.

- **Teclado**: ArrowDown/ArrowUp abren la lista y mueven la opción activa, Home/End (no filtrable), Enter y Espacio eligen, Escape y Tab cierran. La opción activa se anuncia con `aria-activedescendant` y el foco se queda en el combobox.
- **Eventos**: `ChangeSelect` se emite solo cuando la persona elige una opción distinta y `SearchSelect` solo cuando escribe; ya no se emiten al montar. Ahora llevan `detail`: `{ value, label }` y `{ query }` (aditivo).
- **placeholder**: el componente ya no lo sobrescribe con la opción elegida; la etiqueta elegida se deriva de `value` + `options`. Una opción con `selected: true` fija el `value` inicial sin emitir eventos.
- **Lista**: popover del top layer anclado al combobox con CSS anchor positioning; se abre encima si no hay sitio debajo. En navegadores sin anchor positioning, posición absoluta bajo el combobox. Ya no la recorta un contenedor con `overflow: hidden` ni la tapa un `z-index` del padre.
- **variant="number" filtrable**: `<input type="text" inputmode="numeric">` que solo acepta dígitos y no supera la opción mayor (antes `<input type="number">` con `role="combobox"`, una violación axe `aria-allowed-role`).
- **ds-select-option**: no emite `OptionClick` al montar, sin viñetas, nueva prop reflejada `active` (la opción resaltada con el teclado).
- `./components/hooks` conserva `useClickListenerEffect`; se quitan `useSelectDropdownNewPositionHook` y `generateOptionsWrapperNewPositionObject`, helpers internos de posición que ya no se usan.
- Cambio visual menor: el combobox abierto mantiene sus esquinas redondeadas.
