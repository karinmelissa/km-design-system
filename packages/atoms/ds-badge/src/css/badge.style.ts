import { css } from "atomico";

// KM badge: the mono label style in uppercase, 4 x 10 px padding and the style's badge
// radius. neutral: a border line and text-primary; cta-N: the CTA fill with its on-colour;
// a state: the -subtle fill with the state colour as text (decision 10).
export const badgeStyle = css`
  :host {
    --ds-badge--background: transparent;
    --ds-badge--color: var(--ds-color-text-primary, #17181c);
    --ds-badge--border-color: var(--ds-color-border, #17181c);
    --ds-badge--radius: var(--ds-radius-badge, 0);

    display: inline-flex;
    vertical-align: middle;
  }

  :host([variant="cta-1"]) {
    --ds-badge--background: var(--ds-color-cta-1, #9a4f1c);
    --ds-badge--color: var(--ds-color-on-cta-1, #f3efe7);
    --ds-badge--border-color: transparent;
  }
  :host([variant="cta-2"]) {
    --ds-badge--background: var(--ds-color-cta-2, #d9a441);
    --ds-badge--color: var(--ds-color-on-cta-2, #17181c);
    --ds-badge--border-color: transparent;
  }
  :host([variant="cta-3"]) {
    --ds-badge--background: var(--ds-color-cta-3, #5e6b3a);
    --ds-badge--color: var(--ds-color-on-cta-3, #f3efe7);
    --ds-badge--border-color: transparent;
  }
  :host([variant="info"]) {
    --ds-badge--background: var(--ds-color-info-subtle, #e3ebee);
    --ds-badge--color: var(--ds-color-info, #3e5c6b);
    --ds-badge--border-color: transparent;
  }
  :host([variant="success"]) {
    --ds-badge--background: var(--ds-color-success-subtle, #e7ead8);
    --ds-badge--color: var(--ds-color-success, #4f5a2e);
    --ds-badge--border-color: transparent;
  }
  :host([variant="warning"]) {
    --ds-badge--background: var(--ds-color-warning-subtle, #f6ecd2);
    --ds-badge--color: var(--ds-color-warning, #7a5a12);
    --ds-badge--border-color: transparent;
  }
  :host([variant="error"]) {
    --ds-badge--background: var(--ds-color-error-subtle, #f6e3dc);
    --ds-badge--color: var(--ds-color-error, #9c3b26);
    --ds-badge--border-color: transparent;
  }

  .ds-badge {
    box-sizing: border-box;
    display: inline-flex;
    align-items: center;
    padding: var(--ds-space-1, 0.25rem)
      calc(var(--ds-space-2, 0.5rem) + var(--ds-space-1, 0.25rem) / 2);
    border: var(--ds-border-width, 1.5px) solid var(--ds-badge--border-color);
    border-radius: var(--ds-badge--radius);
    background: var(--ds-badge--background);
    color: var(--ds-badge--color);
    font-family: var(--ds-type-label-family, "JetBrains Mono", ui-monospace, monospace);
    font-size: var(--ds-type-label-size, 0.8125rem);
    font-weight: var(--ds-type-label-weight, 400);
    line-height: var(--ds-type-label-line-height, 1.4);
    letter-spacing: var(--ds-type-label-tracking, 0.08em);
    text-transform: uppercase;
    white-space: nowrap;
  }
`;
