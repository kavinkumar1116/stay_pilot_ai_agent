import baseConfig from './base.mjs';

export default [
  ...baseConfig,
  {
    languageOptions: {
      globals: {
        process: 'readonly',
        console: 'readonly',
        Buffer: 'readonly',
      },
    },
  },
];
