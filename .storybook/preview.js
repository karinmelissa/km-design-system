import { decorator } from '@atomico/storybook';
import { MINIMAL_VIEWPORTS } from 'storybook/viewport';
import theme from './uikit-theming';
import {
	withBrandTheme,
	withColorMode,
	modeGlobalType,
	DEFAULT_THEME,
} from './theme-decorators';

const preview = {
	decorators: [decorator({ source: 'html' }), withBrandTheme(), withColorMode],
	globalTypes: {
		...modeGlobalType,
	},
	initialGlobals: {
		theme: DEFAULT_THEME,
		mode: 'system',
	},
	parameters: {
		actions: { argTypesRegex: '^on[A-Z].*' },
		controls: {
			matchers: {
				color: /(background|color)$/i,
				date: /Date$/i,
				selected: /(selected)$/i,
			},
		},
		options: {
			storySort: {
				method: 'alphabetical',
				order: ['Introduction', 'Tokens', 'Atoms', 'Molecules', 'Organisms'],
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
