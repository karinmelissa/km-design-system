---
"@karinmelissa/ds-alert": minor
"@karinmelissa/ds-modal": minor
"@karinmelissa/ds-input": minor
"@karinmelissa/ds-checkbox": minor
"@karinmelissa/ds-select": minor
---

Built-in texts are props, so apps can translate them (the defaults stay in Spanish in 2.x): `closeLabel` on ds-alert ("Cerrar alerta") and ds-modal ("Cerrar"), `showPasswordLabel` / `hidePasswordLabel` on ds-input ("Mostrar contraseña" / "Ocultar contraseña"), `requiredMessage` on ds-checkbox ("Marca esta casilla para continuar.") and ds-select ("Selecciona una opción."). ds-alert renders an unknown `type` as `info` instead of losing its colours and icon. The README API and `./jsx` types list the values of union props declared through a type alias (ds-input `type`, `inputMode`, `autocapitalize`, `autocomplete`; ds-alert `type`).
