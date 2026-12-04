// Tokens for state="error" | "warning" | "success" | "info", per variant. They read
// the feedback roles (--ds-color-<state>, -hover, -active, --ds-color-on-<state>),
// which meet WCAG AA in every theme and mode.
const STRONG: Record<string, string> = {
  success: 'var(--ds-color-success, #0B5417)',
  error: 'var(--ds-color-error, #AE3F46)',
  warning: 'var(--ds-color-warning, #8F4802)',
  info: 'var(--ds-color-info, #00566C)',
};

export const getStateToken = (variant: string, state: string) => {
  const strong = STRONG[state] ?? 'var(--ds-color-action, #17559B)';
  // -hover / -active fall back to the strong role when a theme lacks them
  const role = (suffix = '') => (suffix ? `var(--ds-color-${state}${suffix}, ${strong})` : strong);
  const baseTokens = `
    :host {
      --ds-button--border-width: 0px;
      --ds-button--border-color: transparent;
      --ds-button--border-width-focus: var(--ds-globals-stroke-4, 0.25rem);
      --ds-button--border-color-focus: var(--ds-color-focus-ring, #226BC0);
      --ds-button--background: transparent;
      --ds-button--background-hover: transparent;
      --ds-button--background-active: transparent;
      --ds-button--background-focus: transparent;
      --ds-button--background-disabled: transparent;
      --ds-button--color: ${role()};
      --ds-button--color-hover: ${role('-hover')};
      --ds-button--color-active: ${role('-active')};
      --ds-button--color-focus: ${role()};
      --ds-button--color-disabled: var(--ds-color-text-disabled, #AFAAA3);
      --ds-button--text-decoration: none;
    }`;

  const tokens: Record<string, string> = {
    primary: `
      ${baseTokens}
      :host {
        --ds-button--background: ${role()};
        --ds-button--background-hover: ${role('-hover')};
        --ds-button--background-active: ${role('-active')};
        --ds-button--background-focus: ${role('-hover')};
        --ds-button--background-disabled: var(--ds-color-surface-sunken, #E4E2DD);
        --ds-button--color: var(--ds-color-on-${state}, #FFFFFF);
        --ds-button--color-hover: var(--ds-color-on-${state}, #FFFFFF);
        --ds-button--color-active: var(--ds-color-on-${state}, #FFFFFF);
        --ds-button--color-focus: var(--ds-color-on-${state}, #FFFFFF);
        --ds-button--color-disabled: var(--ds-color-text-disabled, #AFAAA3);
      }`,
    secondary: `
      ${baseTokens}
      :host {
        --ds-button--background: var(--ds-color-surface, #FFFFFF);
        --ds-button--background-hover: var(--ds-color-${state}-subtle, var(--ds-color-surface, #FFFFFF));
        --ds-button--background-active: var(--ds-color-${state}-subtle, var(--ds-color-surface, #FFFFFF));
        --ds-button--background-focus: var(--ds-color-surface, #FFFFFF);
        --ds-button--background-disabled: var(--ds-color-surface, #FFFFFF);
        --ds-button--border-width: var(--ds-globals-stroke-2, 0.125rem);
        --ds-button--border-color: ${role()};
        --ds-button--border-color-hover: ${role('-hover')};
        --ds-button--border-color-active: ${role('-active')};
        --ds-button--border-color-disabled: var(--ds-color-border, #D9D6D0);
      }`,
    tertiary: `
      ${baseTokens}
      :host {
        --ds-button--text-decoration: underline;
      }`,
  };

  return tokens[variant] ? tokens[variant] : baseTokens;
};
