import js from '@eslint/js'
import tseslint from 'typescript-eslint'
import prettier from 'eslint-config-prettier'
import react from 'eslint-plugin-react'
import reactHooks from 'eslint-plugin-react-hooks'
import importPlugin from 'eslint-plugin-import'
import unusedImports from 'eslint-plugin-unused-imports'
import noRelativeImports from 'eslint-plugin-no-relative-import-paths'
import tanstack from '@tanstack/eslint-plugin-query'

const eslintIgnore = [
	'.git/',
	'node_modules/',
	'dist/',
	'dev-dist/',
	'dist-ssr/',
	'build/',
	'coverage/',
	'public/',
	'**/__tests__/**',
	'**/*.test.*',
	'**/*.spec.*',
	'**/*.stories.*',
	'*.min.js',
	'*.config.{js,ts,cjs}',
	'*.d.ts',
	'*.local',
	'.env',
	'.vscode/*',
	'!.vscode/extensions.json',
	'.idea',
	'.DS_Store',
	'*.suo',
	'*.ntvs*',
	'*.njsproj',
	'*.sln',
	'*.sw?'
]

export default tseslint.config(
	{
		ignores: eslintIgnore
	},
	js.configs.recommended,
	tseslint.configs.recommended,
	prettier,
	{
		plugins: {
			react,
			'react-hooks': reactHooks,
			import: importPlugin,
			'unused-imports': unusedImports,
			'no-relative-import-paths': noRelativeImports,
			'@tanstack/query': tanstack
		},
		settings: {
			'import/resolver': {
				typescript: true,
				node: true
			}
		},
		rules: {
			eqeqeq: 'error',
			curly: 'error',

			// React
			'react/react-in-jsx-scope': 'off',
			'react/jsx-uses-react': 'off',
			'react/self-closing-comp': ['error', { component: true, html: true }],

			// React hooks
			'react-hooks/rules-of-hooks': 'error',
			'react-hooks/exhaustive-deps': 'warn',

			// TanStack
			'@tanstack/query/exhaustive-deps': 'warn',

			// Imports
			'@typescript-eslint/no-unused-vars': [
				'warn',
				{
					argsIgnorePattern: '^_',
					varsIgnorePattern: '^_'
				}
			],
			'unused-imports/no-unused-imports': 'error',
			'sort-imports': [
				'error',
				{
					ignoreCase: true,
					ignoreDeclarationSort: true
				}
			],
			'import/order': [
				'warn',
				{
					groups: [
						'external',
						'builtin',
						'internal',
						'sibling',
						'parent',
						'index'
					],
					pathGroups: [
						{
							pattern: 'env',
							group: 'internal'
						},
						{
							pattern: 'theme',
							group: 'internal'
						},
						{
							pattern: 'public/**',
							group: 'internal',
							position: 'after'
						}
					],
					pathGroupsExcludedImportTypes: ['internal'],
					alphabetize: {
						order: 'asc',
						caseInsensitive: true
					}
				}
			],
			'no-relative-import-paths/no-relative-import-paths': [
				'error',
				{
					allowSameFolder: false,
					rootDir: 'src',
					prefix: '@'
				}
			],

			// Enforce consistent type-only imports
			'@typescript-eslint/consistent-type-imports': [
				'error',
				{
					prefer: 'type-imports',
					disallowTypeAnnotations: false
				}
			]
		}
	}
)
