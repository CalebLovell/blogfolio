/* eslint-disable @typescript-eslint/no-require-imports */
const { fontFamily } = require(`tailwindcss/defaultTheme`);
const { orange } = require(`tailwindcss/colors`);

module.exports = {
	content: [`./src/pages/**/*.{js,ts,jsx,tsx}`, `./src/components/**/*.{js,ts,jsx,tsx}`, `./src/utils/projects.ts`],
	darkMode: `class`,
	theme: {
		extend: {
			fontFamily: {
				sans: [`Inter`, ...fontFamily.sans],
				site: [`var(--font-site)`, ...fontFamily.sans],
			},
			minHeight: {
				content: `var(--h-content-area)`,
			},
			colors: {
				orange,
				ink: `#14201a`,
				muted: `#4a574f`,
				line: `#c9d1cb`,
				leaf: `#e9efe6`,
			},
		},
	},
};
