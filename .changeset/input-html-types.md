---
"@karinmelissa/ds-input": minor
---

`type` accepts `email`, `number`, `search`, `tel` and `url` besides `text` and `password`; `inputMode` takes the HTML values (`none`, `text`, `decimal`, `numeric`, `tel`, `search`, `email`, `url`); `autocapitalize` accepts `sentences`; `autocomplete` adds `email`, `username`, `tel`, `url`, `bday` and the other common tokens. The native `input` event is no longer stopped: it leaves the host like that of a native field (`ds-input` is still dispatched).
