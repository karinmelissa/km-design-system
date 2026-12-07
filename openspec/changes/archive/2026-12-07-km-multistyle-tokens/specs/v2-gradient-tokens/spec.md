## REMOVED Requirements

### Requirement: OKLCH brand gradient tokens available in all build outputs

**Reason**: KM forbids smooth colour transitions (analysis decision 9) and the gradients' colours came from theme1–4, which are removed. No component used them.
**Migration**: Replace `--ds-gradient-rainbow` with `--ds-stripe-signature`. The eight two-colour gradients and the five `--ds-globals-gradient-*` have no replacement; use flat KM illustrations (assets) for covers.

### Requirement: Gradient values interpolate in OKLCH color space

**Reason**: Removed with the gradient tokens.
**Migration**: None; `--ds-stripe-signature` uses hard stops, so interpolation does not apply.

### Requirement: Gradient color stops use inline OKLCH values

**Reason**: Removed with the gradient tokens.
**Migration**: None; the stripe's stops reference the `--ds-color-accent-*` roles.
