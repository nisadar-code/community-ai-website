import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTypescript from 'eslint-config-next/typescript';

const eslintConfig = [
  {
    ignores: ['.next/**', 'node_modules/**', 'dist/**', 'communitai/**']
  },
  ...nextVitals,
  ...nextTypescript,
  {
    rules: {
      '@next/next/no-page-custom-font': 'off'
    }
  }
];

export default eslintConfig;
