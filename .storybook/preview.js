import { withAtomico } from "./atomico-decorator";
import { MINIMAL_VIEWPORTS } from "storybook/viewport";
import theme from "./uikit-theming";
import {
  withBrandTheme,
  withColorMode,
  modeGlobalType,
  loadTheme,
  DEFAULT_THEME,
} from "./theme-decorators";

const preview = {
  decorators: [withAtomico, withBrandTheme(), withColorMode],
  globalTypes: {
    ...modeGlobalType,
  },
  initialGlobals: {
    // the story tests run every story once per theme and mode (vitest.config.ts)
    theme: import.meta.env.STORYBOOK_THEME ?? DEFAULT_THEME,
    mode: import.meta.env.STORYBOOK_MODE ?? "system",
  },
  // wait for the theme stylesheet before the story renders (and axe runs)
  beforeEach: async ({ globals }) => {
    await loadTheme(globals.theme ?? DEFAULT_THEME);
  },
  parameters: {
    a11y: {
      // Accessibility violations fail the story tests (and CI).
      test: "error",
      // every rule, color-contrast included, in every theme and mode
    },
    actions: { argTypesRegex: "^on[A-Z].*" },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
        selected: /(selected)$/i,
      },
    },
    docs: {
      theme: theme,
    },
    viewMode: "docs",
    viewport: {
      options: {
        ...MINIMAL_VIEWPORTS,
      },
    },
  },
};

export default preview;
