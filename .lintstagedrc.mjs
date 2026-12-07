export default {
  'package.json': 'pnpm --filter @mountain-ui/* run lint:package',
  '*.{js,ts,tsx}': 'pnpm exec oxlint --fix',
  '*.{js,ts,tsx,md}': 'pnpm exec oxfmt --write'
};
