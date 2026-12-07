import { readdirSync } from 'node:fs';

const packages = readdirSync(new URL('./packages', import.meta.url), { withFileTypes: true })
  .filter(entry => entry.isDirectory())
  .map(entry => entry.name);

export default {
  extends: ['@commitlint/config-conventional'],
  rules: {
    'scope-enum': [2, 'always', ['root', 'release', ...packages]]
  }
};
