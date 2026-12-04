## Context

The decisions of the scale phase. Each one keeps the current toolchain: no new framework, and no
new runner beyond `node --test` for scripts.

## Decisions

- **ds-core is a package, not a folder in config.** The components import it at runtime, so it
  must be published. `atomico` is a peer dependency, so one Atomico runtime is shared. It is built
  with the same `library` step as the components; it has no manifest and no prune step.
- **Which browsers run is chosen by script name.** `test:browsers` sets `npm_lifecycle_event`,
  which the shared Vitest config reads. That works the same in cmd, PowerShell and bash, with no
  `cross-env`. Coverage stays on Chrome (V8).
- **Script tests copy fixtures.** The checks take `DS_ROOT`; tests copy a package, its story, its
  manifest or the themes to a temporary folder and break one rule each.
- **Story matrix by path.** A `git diff` against the PR base decides; full history is fetched in CI.
- **No @atomico/storybook.** Its `define()` only computed default args; `stories/define.ts` does
  that in 20 lines. Controls come from `customElementsManifest`.

## Risks / Trade-offs

- Firefox/WebKit add about a minute to CI, plus the browser install.
- A component-only PR no longer checks themes 2–4. Roles are checked by `check:contrast` in every
  theme, and the full matrix still runs on `main`.
