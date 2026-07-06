module.exports = {
  root: true,
  env: { browser: true, es2021: true },
  extends: [
    'eslint:recommended',
    'plugin:react/recommended',
    'plugin:react/jsx-runtime',
    'plugin:react-hooks/recommended',
  ],
  parserOptions: {
    ecmaVersion: 'latest',
    sourceType: 'module',
    ecmaFeatures: { jsx: true },
  },
  settings: {
    react: { version: 'detect' },
    'import/resolver': {
      alias: {
        map: [
          ['@', './src'],
          ['@app', './src/app'],
          ['@components', './src/components'],
          ['@features', './src/features'],
          ['@hooks', './src/hooks'],
          ['@services', './src/services'],
          ['@store', './src/store'],
          ['@utils', './src/utils'],
          ['@config', './src/config'],
          ['@assets', './src/assets'],
          ['@lib', './src/lib'],
          ['@workers', './src/workers'],
          ['@styles', './src/styles'],
          ['@shared', './src/shared'],
        ],
        extensions: ['.js', '.jsx'],
      },
    },
  },
  plugins: ['react', 'react-hooks'],
  rules: {
    'react/prop-types': 'off',
    'react/jsx-no-target-blank': 'error',
    'react-hooks/rules-of-hooks': 'error',
    'react-hooks/exhaustive-deps': 'warn',
    'no-unused-vars': ['warn', { argsIgnorePattern: '^_', varsIgnorePattern: '^_' }],
    'no-console': ['warn', { allow: ['warn', 'error'] }],
  },
};
