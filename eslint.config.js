import js from '@eslint/js';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTypescript from 'eslint-config-next/typescript';
import jsxA11y from 'eslint-plugin-jsx-a11y';
import { defineConfig, globalIgnores } from 'eslint/config';
import tseslint from 'typescript-eslint';

const scopeToWeb = (configs) =>
  configs.map((config) => ({ ...config, files: ['apps/web/**/*.{ts,tsx}'] }));

export default defineConfig([
  globalIgnores(['**/.next/', '**/next-env.d.ts']),
  js.configs.recommended,
  tseslint.configs.strict,
  ...scopeToWeb(nextVitals),
  ...scopeToWeb(nextTypescript),
  {
    // Next already registers the jsx-a11y plugin, so take only the strict rules
    files: ['apps/web/**/*.tsx'],
    rules: jsxA11y.flatConfigs.strict.rules,
  },
  {
    files: ['apps/web/**/*.{ts,tsx}'],
    settings: { next: { rootDir: 'apps/web' } },
  },
]);
