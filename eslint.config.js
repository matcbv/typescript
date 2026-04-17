import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import prettierPlugin from 'eslint-plugin-prettier';
import prettierConfig from 'eslint-config-prettier';
import globals from 'globals';

export default [
	js.configs.recommended,

	...tseslint.configs.recommended,

	{
		languageOptions: {
			parser: tseslint.parser,
			ecmaVersion: 2020,
			sourceType: 'module',
			globals: {
				...globals.browser,
				...globals.node,
				Atomics: 'readonly',
				SharedArrayBuffer: 'readonly',
			},
		},

		plugins: {
			'@typescript-eslint': tseslint.plugin,
			prettier: prettierPlugin,
		},

		rules: {
			'prettier/prettier': 'warn',
		},
	},

	prettierConfig,
];
