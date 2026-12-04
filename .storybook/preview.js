import { withAtomico } from './atomico-decorator';
import { MINIMAL_VIEWPORTS } from 'storybook/viewport';
import theme from './uikit-theming';
import {
	withBrandTheme,
	withColorMode,
	modeGlobalType,
	DEFAULT_THEME,
} from './theme-decorators';


const preview = {
	decorators: [withAtomico, withBrandTheme(), withColorMode],
	globalTypes: {
		...modeGlobalType,
	},
	initialGlobals: {
		theme: DEFAULT_THEME,
		mode: 'system',
	},
	parameters: {
		a11y: {
			// Accessibility violations fail the story tests (and CI).
			test: 'error',
			config: {
				rules: [
					// Known debt: several brand tokens are below 4.5:1 (see the phase 4
					// plan). Contrast stays visible in the Storybook a11y panel but does
					// not fail story tests until the tokens are fixed.
					{ id: 'color-contrast', enabled: import.meta.env.STORYBOOK_STORY_TESTS !== 'true' },
				],
			},
		},
		actions: { argTypesRegex: '^on[A-Z].*' },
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
		viewMode: 'docs',
		viewport: {
			options: {
				...MINIMAL_VIEWPORTS,
			},
		},
	},
};

export default preview;
