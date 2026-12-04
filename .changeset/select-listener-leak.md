---
"@karinmelissa/ds-select": patch
---

Corrige una fuga de listeners: cada vez que se abría la lista quedaba un listener de `click` en `document` que nunca se quitaba. También corrige el color del thumb del scroll al pasar el mouse, que apuntaba a un token inexistente (`--ds-globals-color-neutrals-200`).
