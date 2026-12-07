import { css } from "atomico";

// KM avatar: a circle of 32, 48 or 72 px. Photo cropped to cover, no border; initials in
// mono 600 at 40 % of the diameter on surface-sunken. Status: a 10 px square at the bottom
// right with a 2 px ring in the surface colour, code-ok when available, text-secondary
// when away.
export const avatarStyle = css`
  :host {
    --ds-avatar--background: var(--ds-color-surface-sunken, #e8e1d3);
    --ds-avatar--color: var(--ds-color-text-primary, #17181c);
    --ds-avatar--ring-color: var(--ds-color-surface, #f3efe7);

    --_avatar-size: 48px;

    display: inline-flex;
    vertical-align: middle;
  }
  :host([size="sm"]) {
    --_avatar-size: 32px;
  }
  :host([size="lg"]) {
    --_avatar-size: 72px;
  }

  .ds-avatar {
    position: relative;
    display: inline-grid;
    place-content: center;
    flex: none;
    width: var(--_avatar-size);
    height: var(--_avatar-size);
    border-radius: var(--ds-radius-round, 50%);
    background: var(--ds-avatar--background);
    color: var(--ds-avatar--color);
  }

  .ds-avatar-photo {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: inherit;
  }

  .ds-avatar-initials {
    font-family: var(--ds-type-code-family, "JetBrains Mono", ui-monospace, monospace);
    font-weight: 600;
    font-size: calc(var(--_avatar-size) * 0.4);
    line-height: 1;
    user-select: none;
  }

  .ds-avatar-status {
    position: absolute;
    right: 0;
    bottom: 0;
    box-sizing: border-box;
    width: 10px;
    height: 10px;
    border: 2px solid var(--ds-avatar--ring-color);
    border-radius: var(--ds-radius-check, 0);
    background: var(--ds-color-code-ok, #5e6b3a);
  }
  :host([status="away"]) .ds-avatar-status {
    background: var(--ds-color-text-secondary, #3b3a38);
  }
`;
