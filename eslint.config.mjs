import antfu from '@antfu/eslint-config';
import jsxA11y from 'eslint-plugin-jsx-a11y';
import tailwind from 'eslint-plugin-tailwindcss';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

export default antfu(
  {
    react: true,
    nextjs: true,
    typescript: true,

    // Configuration preferences
    lessOpinionated: true,
    isInEditor: false,

    // Code style
    stylistic: {
      semi: true,
      indent: 2,
      quotes: 'single',
    },

    // Format settings
    formatters: {
      css: true,
    },

    // Ignored paths
    ignores: [],
  },
  // --- Accessibility Rules ---
  jsxA11y.flatConfigs.recommended,
  // --- Tailwind CSS Rules ---
  ...tailwind.configs['flat/recommended'],
  {
    settings: {
      tailwindcss: {
        config: `${dirname(fileURLToPath(import.meta.url))}/src/styles/global.css`,
      },
    },
  },
  // --- Custom Rule Overrides ---
  {
    rules: {
      'antfu/no-top-level-await': 'off', // Allow top-level await
      'style/brace-style': ['error', '1tbs'], // Use the default brace style
      'ts/consistent-type-definitions': ['error', 'type'], // Use `type` instead of `interface`
      'react/prefer-destructuring-assignment': 'off', // Vscode doesn't support automatically destructuring, it's a pain to add a new variable
      'node/prefer-global/process': 'off', // Allow using `process.env`
      'test/padding-around-all': 'error', // Add padding in test files
      'test/prefer-lowercase-title': 'off', // Allow using uppercase titles in test titles
      'perfectionist/sort-imports': 'off', // Disable strict import sorting to avoid conflicts
      'import/order': 'off', // Disable import order enforcement
      'style/no-multiple-empty-lines': ['error', { max: 1, maxEOF: 0, maxBOF: 0 }], // Max 1 empty line, none at EOF/BOF
      'no-trailing-spaces': 'error', // Remove trailing spaces
      'no-console': 'off',
    },
  },
);
