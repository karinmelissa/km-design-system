// Default-state tokens per variant. Every colour points at a v2 semantic role
// (--ds-color-*), with the theme1 light value as fallback: themes and dark mode
// change the button without touching it.
export const getToken = (variant: string) => {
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
      --ds-button--color: var(--ds-color-action, #17559B);
      --ds-button--color-hover: var(--ds-color-action-hover, #124177);
      --ds-button--color-active: var(--ds-color-action-active, #0D2F57);
      --ds-button--color-focus: var(--ds-color-action, #17559B);
      --ds-button--color-disabled: var(--ds-color-text-disabled, #AFAAA3);
      --ds-button--text-decoration: none;
    }`;

  const tokens: Record<string, string> = {
    primary: `
      ${baseTokens}
      :host {
        --ds-button--background: var(--ds-color-action, #17559B);
        --ds-button--background-hover: var(--ds-color-action-hover, #124177);
        --ds-button--background-active: var(--ds-color-action-active, #0D2F57);
        --ds-button--background-focus: var(--ds-color-action-hover, #124177);
        --ds-button--background-disabled: var(--ds-color-surface-sunken, #E4E2DD);
        --ds-button--color: var(--ds-color-on-action, #FFFFFF);
        --ds-button--color-hover: var(--ds-color-on-action, #FFFFFF);
        --ds-button--color-active: var(--ds-color-on-action, #FFFFFF);
        --ds-button--color-focus: var(--ds-color-on-action, #FFFFFF);
        --ds-button--color-disabled: var(--ds-color-text-disabled, #AFAAA3);
      }`,
    secondary: `
      ${baseTokens}
      :host {
        --ds-button--background: var(--ds-color-surface, #FFFFFF);
        --ds-button--background-hover: var(--ds-color-action-subtle, #E7F1FC);
        --ds-button--background-active: var(--ds-color-action-subtle, #E7F1FC);
        --ds-button--background-focus: var(--ds-color-surface, #FFFFFF);
        --ds-button--background-disabled: var(--ds-color-surface, #FFFFFF);
        --ds-button--border-width: var(--ds-globals-stroke-2, 0.125rem);
        --ds-button--border-color: var(--ds-color-action, #17559B);
        --ds-button--border-color-hover: var(--ds-color-action-hover, #124177);
        --ds-button--border-color-active: var(--ds-color-action-active, #0D2F57);
        --ds-button--border-color-disabled: var(--ds-color-border, #D9D6D0);
      }`,
    tertiary: `
      ${baseTokens}`,
  };

  return tokens[variant] ? tokens[variant] : baseTokens;
};
