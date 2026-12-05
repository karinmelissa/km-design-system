/**
 * The icon set: KM's line icons on a 24 × 24 grid (generated from the KM design system
 * `assets/Icons/icons.json`; rectangles and circles converted to path data). Paths are
 * stroked, never filled: the stroke width, cap and join come from the style
 * (`--ds-icon-stroke`, `--ds-icon-cap`, `--ds-icon-join`). State icons keep KM's shapes:
 * info and success a circle, warning a triangle, error a square.
 */
export const icons = {
  "arrow-left": { viewBox: "0 0 24 24", d: "M20 12H4M10 6l-6 6 6 6" },
  "arrow-right": { viewBox: "0 0 24 24", d: "M4 12H20M14 6l6 6-6 6" },
  "arrow-up-right": { viewBox: "0 0 24 24", d: "M7 17L17 7M9 7H17V15" },
  book: {
    viewBox: "0 0 24 24",
    d: "M12 6V20M12 6C10 4.5 7 4 3 4V18c4 0 7 .5 9 2M12 6c2-1.5 5-2 9-2V18c-4 0-7 .5-9 2",
  },
  briefcase: { viewBox: "0 0 24 24", d: "M3 7H21V20H3ZM9 7V4H15V7M3 12H21" },
  calendar: { viewBox: "0 0 24 24", d: "M3 5H21V21H3ZM3 10H21M8 3V7M16 3V7" },
  check: { viewBox: "0 0 24 24", d: "M5 12.5l4.5 4.5L19 7" },
  "chevron-down": { viewBox: "0 0 24 24", d: "M6 9l6 6 6-6" },
  "chevron-right": { viewBox: "0 0 24 24", d: "M9 6l6 6-6 6" },
  close: { viewBox: "0 0 24 24", d: "M6 6L18 18M18 6L6 18" },
  code: { viewBox: "0 0 24 24", d: "M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" },
  composition: {
    viewBox: "0 0 24 24",
    d: "M4 4H11V11H4ZM13 7.5a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0 -7 0ZM4 20A7 7 0 0 1 11 13V20ZM13 13H20V20H13Z",
  },
  download: { viewBox: "0 0 24 24", d: "M12 4V15M7 10l5 5 5-5M4 20H20" },
  edit: { viewBox: "0 0 24 24", d: "M4 20H8L19 9l-4-4L4 16ZM13 7l4 4" },
  error: { viewBox: "0 0 24 24", d: "M3 3H21V21H3ZM9 9l6 6M15 9l-6 6" },
  eye: {
    viewBox: "0 0 24 24",
    d: "M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12ZM9 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0Z",
  },
  "eye-off": {
    viewBox: "0 0 24 24",
    d: "M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12ZM9 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0ZM4 4L20 20",
  },
  file: { viewBox: "0 0 24 24", d: "M6 3H14L19 8V21H6ZM14 3V8H19" },
  folder: { viewBox: "0 0 24 24", d: "M3 6H10L12 8H21V19H3Z" },
  "git-branch": {
    viewBox: "0 0 24 24",
    d: "M4 3H8V7H4ZM4 17H8V21H4ZM16 7a2 2 0 1 0 4 0a2 2 0 1 0 -4 0ZM6 7V17M16 7c-6 0-10 3-10 8",
  },
  info: { viewBox: "0 0 24 24", d: "M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0ZM12 11V17M12 7.5V8" },
  link: { viewBox: "0 0 24 24", d: "M9 16H7a4 4 0 0 1 0-8h2M15 8h2a4 4 0 0 1 0 8h-2M8 12h8" },
  location: {
    viewBox: "0 0 24 24",
    d: "M12 21l-6.5-9a7.5 7.5 0 1 1 13 0ZM9.5 9a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0 -5 0Z",
  },
  mail: { viewBox: "0 0 24 24", d: "M3 6H21V18H3ZM3 6l9 7 9-7" },
  menu: { viewBox: "0 0 24 24", d: "M4 7H20M4 12H20M4 17H14" },
  minus: { viewBox: "0 0 24 24", d: "M5 12H19" },
  moon: { viewBox: "0 0 24 24", d: "M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z" },
  plus: { viewBox: "0 0 24 24", d: "M12 5V19M5 12H19" },
  search: { viewBox: "0 0 24 24", d: "M4.5 10.5a6 6 0 1 0 12 0a6 6 0 1 0 -12 0ZM15 15l5 5" },
  sliders: {
    viewBox: "0 0 24 24",
    d: "M4 7H14M18 7H20M4 17H8M12 17H20M14 5H18V9H14ZM8 15H12V19H8Z",
  },
  success: { viewBox: "0 0 24 24", d: "M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0ZM8 12.5l3 3 5-6" },
  sun: {
    viewBox: "0 0 24 24",
    d: "M8 12a4 4 0 1 0 8 0a4 4 0 1 0 -8 0ZM12 2V4M12 20V22M2 12H4M20 12H22M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4",
  },
  terminal: { viewBox: "0 0 24 24", d: "M3 4H21V20H3ZM7 10l3 3-3 3M12 16H17" },
  trash: { viewBox: "0 0 24 24", d: "M4 7H20M9 7V4H15V7M6 7l1 13H17L18 7" },
  upload: { viewBox: "0 0 24 24", d: "M12 20V9M7 14l5-5 5 5M4 4H20" },
  user: { viewBox: "0 0 24 24", d: "M8 8a4 4 0 1 0 8 0a4 4 0 1 0 -8 0ZM4 21a8 8 0 0 1 16 0" },
  warning: { viewBox: "0 0 24 24", d: "M12 3L22 20H2ZM12 10V14M12 17V17.5" },
} as const satisfies Record<string, { viewBox: string; d: string }>;

/** Names of the set, the values `<ds-icon name>` accepts. */
export type IconName = keyof typeof icons;

/** Every icon name, in alphabetical order (for galleries and tests). */
export const iconNames = Object.keys(icons) as IconName[];
