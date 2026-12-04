export const getToken = (variant: string) => {
  const baseTokens = `
    :host {
      --ds-button--border-width: 0px;
      --ds-button--border-color: transparent;
      --ds-button--border-width-focus: var(--ds-globals-stroke-4, 0.25rem);
      --ds-button--border-color-focus: var(--ds-primary-color-700);
      --ds-button--background: transparent;
      --ds-button--background-hover: transparent;
      --ds-button--background-active: transparent;
      --ds-button--background-focus: transparent;
      --ds-button--background-disabled: transparent;
      --ds-button--color: var(--ds-primary-color-500);
      --ds-button--color-hover: var(--ds-primary-color-700);
      --ds-button--color-active: var(--ds-primary-color-400);
      --ds-button--color-focus: var(--ds-primary-color-600);
      --ds-button--color-disabled: var(--ds-globals-color-neutrals-50);
      --ds-button--text-decoration: none;
    }`;

  const tokens: Record<string, string> = {
    primary: `
      ${baseTokens}
      :host {
        --ds-button--border-width: 0px;
        --ds-button--background: var(--ds-primary-color-400);
        --ds-button--background-hover: var(--ds-primary-color-500);
        --ds-button--background-active: var(--ds-primary-color-600);
        --ds-button--background-focus: var(--ds-primary-color-500);
        --ds-button--background-disabled: var(--ds-globals-color-neutrals-10);
        --ds-button--color: var(--ds-globals-color-neutrals-0);
        --ds-button--color-hover: var(--ds-globals-color-neutrals-0);
        --ds-button--color-active: var(--ds-globals-color-neutrals-0);
        --ds-button--color-focus: var(--ds-globals-color-neutrals-0);
        --ds-button--color-disabled: var(--ds-globals-color-neutrals-60);
        --ds-button--border-color: transparent;
      }`,
    secondary: `
      ${baseTokens}
    :host {
      --ds-button--background: var(--ds-globals-color-neutrals-0);
      --ds-button--background-hover: var(--ds-globals-color-neutrals-0);
      --ds-button--background-active: var(--ds-globals-color-neutrals-10);
      --ds-button--background-focus: var(--ds-globals-color-neutrals-0);
      --ds-button--background-disabled: var(--ds-globals-color-neutrals-0);
      --ds-button--color: var(--ds-primary-color-400);
      --ds-button--color-hover: var(--ds-primary-color-600);
      --ds-button--color-active: var(--ds-primary-color-700);
      --ds-button--color-focus: var(--ds-primary-color-500);
      --ds-button--color-disabled: var(--ds-globals-color-neutrals-50);
      --ds-button--border-width: var(--ds-globals-stroke-2, 0.125rem);
      --ds-button--border-color: var(--ds-primary-color-400);
      --ds-button--border-color-hover: var(--ds-primary-color-600);
      --ds-button--border-color-active: var(--ds-primary-color-700);
      --ds-button--border-color-disabled: var(--ds-globals-color-neutrals-30); 
    }`,
    tertiary: `
      ${baseTokens}
      :host {
        --ds-button--border-width: 0px;
        --ds-button--background: transparent;
        --ds-button--background-hover: transparent;
        --ds-button--background-active: transparent;
        --ds-button--background-focus: transparent;
        --ds-button--background-disabled: transparent;
        --ds-button--color: var(--ds-primary-color-400);
        --ds-button--color-hover: var(--ds-primary-color-600);
        --ds-button--color-active: var(--ds-primary-color-700);
        --ds-button--color-focus: var(--ds-primary-color-700);
        --ds-button--color-disabled: var(--ds-globals-color-neutrals-50);
      }`,
  };

  return tokens[variant] ? tokens[variant] : baseTokens;
};
