import { css } from "atomico";

// KM loaders, built from the brand pieces in CSS (no SVG):
// - bar: the three accent segments of the logo light up in turn (1.2 s, 0.2 s apart);
// - composition: square, sun, quarter circle and block pulse clockwise (1.6 s);
// - console: "$ <label>" with a | / — \ spinner and a blinking cursor in code-string;
// - progress: a bordered track with an action fill and the percentage in mono.
// Under prefers-reduced-motion nothing moves and a static, fully lit state shows.
export const loaderStyle = css`
  :host {
    --ds-loader--progress-width: 200px;
    --ds-loader--progress-fill: var(--ds-color-action, #17181c);
    --ds-loader--text-color: var(--ds-color-text-primary, #17181c);

    display: inline-flex;
  }

  .ds-loader {
    display: inline-flex;
    flex-direction: column;
    align-items: center;
    gap: var(--ds-space-2, 0.5rem);
  }

  /* the label names the indeterminate loaders without being seen */
  .ds-loader-label {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }

  /* bar */
  .ds-loader-segments {
    display: inline-flex;
    gap: var(--ds-space-1, 0.25rem);
  }
  .ds-loader-segment {
    width: 36px;
    height: 10px;
    border-radius: var(--ds-radius-badge, 0);
    background: var(--ds-color-accent-1, #b5652b);
    opacity: 0.25;
    animation: ds-loader-light 1.2s ease-in-out infinite;
  }
  .ds-loader-segment:nth-child(2) {
    background: var(--ds-color-accent-2, #d9a441);
    animation-delay: 0.2s;
  }
  .ds-loader-segment:nth-child(3) {
    background: var(--ds-color-accent-3, #5e6b3a);
    animation-delay: 0.4s;
  }
  @keyframes ds-loader-light {
    0%,
    100% {
      opacity: 0.25;
    }
    40% {
      opacity: 1;
    }
  }

  /* composition: a 2 x 2 grid, pulsing clockwise (top left, top right, bottom right, bottom left) */
  .ds-loader-pieces {
    display: grid;
    grid-template-columns: 28px 28px;
    gap: var(--ds-space-1, 0.25rem);
  }
  .ds-loader-piece {
    width: 28px;
    height: 28px;
    transform: scale(0.6);
    animation: ds-loader-pulse 1.6s ease-in-out infinite;
  }
  .ds-loader-square {
    background: var(--ds-color-accent-1, #b5652b);
  }
  .ds-loader-sun {
    background: var(--ds-color-accent-2, #d9a441);
    border-radius: 50%;
    animation-delay: 0.4s;
  }
  .ds-loader-quarter {
    background: var(--ds-color-accent-3, #5e6b3a);
    border-top-left-radius: 100%;
    animation-delay: 1.2s;
  }
  .ds-loader-block {
    background: var(--ds-color-block, #17181c);
    animation-delay: 0.8s;
  }
  @keyframes ds-loader-pulse {
    0%,
    100% {
      transform: scale(0.6);
    }
    30% {
      transform: scale(1);
    }
  }

  /* console */
  .ds-loader-console {
    color: var(--ds-loader--text-color);
    font-family: var(--ds-type-code-family, "JetBrains Mono", ui-monospace, monospace);
    font-size: var(--ds-type-code-size, 0.875rem);
    line-height: var(--ds-type-code-line-height, 1.5);
    white-space: nowrap;
  }
  .ds-loader-spinner::after {
    content: "|";
    display: inline-block;
    width: 1ch;
    margin-inline-start: 1ch;
    color: var(--ds-color-code-string, #9a4f1c);
    animation: ds-loader-spin 0.8s steps(1) infinite;
  }
  @keyframes ds-loader-spin {
    0% {
      content: "|";
    }
    25% {
      content: "/";
    }
    50% {
      content: "—";
    }
    75% {
      content: "\\";
    }
  }
  .ds-loader-cursor::after {
    content: "▍";
    margin-inline-start: 1ch;
    color: var(--ds-color-code-string, #9a4f1c);
    animation: ds-loader-blink 1.1s steps(1) infinite;
  }
  @keyframes ds-loader-blink {
    50% {
      opacity: 0;
    }
  }

  /* progress */
  .ds-loader-progress {
    align-items: stretch;
    width: var(--ds-loader--progress-width);
  }
  .ds-loader-track {
    box-sizing: border-box;
    height: 10px;
    border: var(--ds-border-width, 1.5px) solid var(--ds-color-border, #17181c);
    border-radius: var(--ds-radius-badge, 0);
    overflow: hidden;
  }
  .ds-loader-fill {
    height: 100%;
    width: var(--_loader-value, 0%);
    background: var(--ds-loader--progress-fill);
    transition: width var(--ds-motion-base, 200ms) var(--ds-motion-easing, ease);
  }
  .ds-loader-percent {
    align-self: flex-end;
    color: var(--ds-loader--text-color);
    font-family: var(--ds-type-code-family, "JetBrains Mono", ui-monospace, monospace);
    font-size: var(--ds-type-label-size, 0.8125rem);
    line-height: var(--ds-type-label-line-height, 1.4);
  }

  @media (prefers-reduced-motion: reduce) {
    .ds-loader-segment,
    .ds-loader-piece,
    .ds-loader-spinner::after,
    .ds-loader-cursor::after {
      animation: none;
    }
    .ds-loader-segment {
      opacity: 1;
    }
    .ds-loader-piece {
      transform: none;
    }
    .ds-loader-fill {
      transition: none;
    }
  }
`;
