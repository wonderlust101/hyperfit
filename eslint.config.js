import js from '@eslint/js';
import stylistic from '@stylistic/eslint-plugin';
import globals from 'globals';
import react from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';

const JS_FILES = ['**/*.{js,jsx,cjs,mjs}'];

const CONTROL_FLOW = ['if', 'for', 'while', 'do', 'switch', 'try'];

// Code style copied from Frontpage (packages/eslint-config/index.mjs, `style`): ESLint Stylistic formats JS files
// through `eslint --fix`, and Prettier formats everything else. Prettier would put a brace-free `if` body on the `if` line.
const BASE = stylistic.configs.customize({
    indent: 4,
    quotes: 'single',
    semi: true,
    jsx: true,
    arrowParens: true,
    braceStyle: '1tbs',
    blockSpacing: true,
    quoteProps: 'as-needed',
});

const style = {
    files: JS_FILES,
    plugins: { '@stylistic': stylistic },
    rules: {
        ...BASE.rules,
        '@stylistic/nonblock-statement-body-position': ['error', 'below'],
        '@stylistic/brace-style': ['error', '1tbs', { allowSingleLine: false }],
        '@stylistic/jsx-quotes': ['error', 'prefer-double'],
        '@stylistic/quotes': ['error', 'single', { avoidEscape: true, allowTemplateLiterals: 'avoidEscape' }],
        '@stylistic/operator-linebreak': ['error', 'after', { overrides: { '?': 'before', ':': 'before', '|': 'before', '&': 'before' } }],
        '@stylistic/jsx-one-expression-per-line': 'off',
        '@stylistic/jsx-wrap-multilines': 'off',
        '@stylistic/jsx-curly-newline': 'off',
        '@stylistic/multiline-ternary': 'off',
        '@stylistic/list-style': 'off',
        '@stylistic/indent-binary-ops': 'off',
        '@stylistic/max-len': [
            'error',
            { code: 160, tabWidth: 4, ignoreUrls: true, ignoreStrings: true, ignoreTemplateLiterals: true, ignoreRegExpLiterals: true },
        ],
        '@stylistic/padding-line-between-statements': [
            'error',
            { blankLine: 'always', prev: 'directive', next: '*' },
            { blankLine: 'always', prev: 'import', next: '*' },
            { blankLine: 'any', prev: 'import', next: 'import' },
            { blankLine: 'always', prev: ['const', 'let'], next: '*' },
            { blankLine: 'any', prev: ['const', 'let'], next: ['const', 'let'] },
            { blankLine: 'always', prev: 'expression', next: ['const', 'let'] },
            { blankLine: 'always', prev: '*', next: CONTROL_FLOW },
            { blankLine: 'always', prev: CONTROL_FLOW, next: '*' },
            { blankLine: 'always', prev: '*', next: 'return' },
            { blankLine: 'always', prev: '*', next: 'function' },
        ],
        '@stylistic/lines-between-class-members': ['error', 'always', { exceptAfterSingleLine: true }],
        '@stylistic/no-multiple-empty-lines': ['error', { max: 1, maxBOF: 0, maxEOF: 0 }],
        '@stylistic/padded-blocks': ['error', 'never'],
        curly: 'off',
    },
};

export default [
    { ignores: ['dist', 'coverage', 'playwright-report', 'test-results'] },
    {
        files: JS_FILES,
        languageOptions: {
            ecmaVersion: 'latest',
            sourceType: 'module',
            globals: globals.browser,
            parserOptions: { ecmaFeatures: { jsx: true } },
        },
        settings: { react: { version: '18.3' } },
        plugins: {
            react,
            'react-hooks': reactHooks,
            'react-refresh': reactRefresh,
        },
        rules: {
            ...js.configs.recommended.rules,
            ...react.configs.recommended.rules,
            ...react.configs['jsx-runtime'].rules,
            ...reactHooks.configs.recommended.rules,
            // TypeScript replaces prop-types.
            'react/prop-types': 'off',
            // Lets `const { _id, ...rest } = doc` drop fields without a lint error.
            'no-unused-vars': ['error', { ignoreRestSiblings: true }],
            'react/jsx-no-target-blank': 'off',
            'react-refresh/only-export-components': ['warn', { allowConstantExport: true }],
        },
    },
    {
        files: ['server/**', 'e2e/**', '*.config.js'],
        languageOptions: { globals: globals.node },
    },
    {
        // Dead CommonJS server code left in src/; removed with the legacy layer (Existing features, HWA-45).
        files: ['src/features/authentication/validateRoutes.js', 'src/features/authentication/validationController.js'],
        languageOptions: { globals: globals.node },
    },
    {
        files: ['src/features/authentication/validateRoutes.js'],
        languageOptions: { sourceType: 'commonjs' },
    },
    {
        files: ['server/**/*.cjs'],
        languageOptions: { sourceType: 'commonjs' },
    },
    style,
];
