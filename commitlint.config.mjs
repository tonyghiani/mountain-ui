export default {
  extends: ['@commitlint/config-conventional'],
  rules: {
    'scope-enum': [
      2,
      'always',
      ['root', 'release', 'doc-tools', 'icons', 'react-components', 'react-hooks', 'utils']
    ]
  }
};
