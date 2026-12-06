export default {
  'package.json': 'pnpm --filter @mountain-ui/* run lint:package',
  '*.{js,ts,tsx}': 'pnpm --filter @mountain-ui/* run lint --fix',
  '*.{js,ts,tsx,md}': 'pnpm exec prettier --write --ignore-unknown'
};
