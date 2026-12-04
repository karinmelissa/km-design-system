## REMOVED Requirements

### Requirement: Deprecated 1.x names during 2.x

**Reason**: 3.0 removes the 1.x event names, as announced in 2.0.

**Migration**: listen to the `ds-*` event with the same `detail` (table in `docs/migration-2.0.md`);
`scripts/codemod-3.0.mjs` rewrites the names.
