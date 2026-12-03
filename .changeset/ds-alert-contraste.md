---
"@karinmelissa/ds-alert": patch
---

Fix unreadable alert text: the font colour token pointed at `--ds-globals-color-neutrals-20`, a very light grey (#D9D6D0, contrast ~1.03:1 on the alert backgrounds). Text now uses `neutrals-100` and the close icon `neutrals-90`.
