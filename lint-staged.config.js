/** @type {import('lint-staged').Config} */
const config = {
	'src/**/*.{js,jsx,ts,tsx}': ['eslint --fix', 'prettier --write'],
	'**/*.{json,md,yml,yaml}': ['prettier --write']
}

export default config
