import { getApiReference } from './api_reference';

describe('getApiReference', () => {
  it('exposes component, inherited, and compound-member props', () => {
    const reference = getApiReference({ packageSlug: 'components', apiName: 'MntAppShell' });
    const navigationProp = reference?.props.find(property => property.name === 'navigation');
    const classNameProp = reference?.props.find(property => property.name === 'className');
    const navigationMember = reference?.members.find(member => member.name === 'NavItem');

    expect(navigationProp).toMatchObject({ type: 'ReactNode', isInherited: false });
    expect(classNameProp).toMatchObject({ type: 'string', isInherited: true });
    expect(navigationMember).toMatchObject({
      props: expect.arrayContaining([
        expect.objectContaining({ name: 'isActive', type: 'boolean' }),
        expect.objectContaining({ name: 'href', type: 'string' })
      ])
    });
  });

  it('exposes hook, utility, and icon call signatures', () => {
    const hook = getApiReference({ packageSlug: 'hooks', apiName: 'useDarkMode' });
    const utility = getApiReference({ packageSlug: 'utils', apiName: 'formatDuration' });
    const icon = getApiReference({ packageSlug: 'icons', apiName: 'MntIcon' });

    expect(hook?.signatures[0]).toMatchObject({
      parameters: [
        {
          name: 'options',
          properties: expect.arrayContaining([
            expect.objectContaining({ name: 'storageKey', type: 'string' })
          ])
        }
      ],
      returnType: '[boolean, (_isDark: boolean) => void]'
    });
    expect(utility?.signatures[0]).toMatchObject({
      parameters: [{ name: 'ms', type: 'number' }],
      returnType: 'string'
    });
    expect(icon?.props).toEqual(
      expect.arrayContaining([expect.objectContaining({ name: 'size' })])
    );
  });
});
