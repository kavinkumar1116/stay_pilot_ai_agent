import baseConfig from './base.mjs';

export default [
  ...baseConfig,
  {
    rules: {
      'no-console': ['warn', { allow: ['warn', 'error'] }],
    },
  },
];
