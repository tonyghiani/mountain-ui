import { getApiReference } from './api_reference';

describe('getApiReference', () => {
  it('exposes component, inherited, and compound-member props', () => {
    const reference = getApiReference({ packageSlug: 'components', apiName: 'MntAppShell' });
    const navigationProp = reference?.props.find(property => property.name === 'navigation');
    const classNameProp = reference?.props.find(property => property.name === 'className');
    const navigationMember = reference?.members.find(member => member.name === 'NavItem');
    const memberProps = navigationMember?.props ?? [];
    const refProp = memberProps.find(property => property.name === 'ref');
    const clickProp = memberProps.find(property => property.name === 'onClick');

    expect(navigationProp).toMatchObject({ type: 'ReactNode', isInherited: false });
    expect(classNameProp).toMatchObject({ type: 'string', isInherited: true });
    expect(memberProps).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ name: 'isActive', type: 'boolean' }),
        expect.objectContaining({ name: 'href', type: 'string' }),
        expect.objectContaining({ name: 'children', type: expect.stringContaining('ReactNode') })
      ])
    );
    expect(refProp?.type).toEqual(expect.stringContaining('HTMLAnchorElement'));
    expect(refProp?.type).toEqual(expect.stringContaining('HTMLButtonElement'));
    expect(refProp?.type).not.toContain('HTMLDivElement');
    expect(clickProp?.type).toEqual(expect.stringContaining('HTMLAnchorElement'));
    expect(clickProp?.type).toEqual(expect.stringContaining('HTMLButtonElement'));
    expect(clickProp?.type).not.toContain('HTMLDivElement');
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
      expect.arrayContaining([
        expect.objectContaining({ name: 'size' }),
        expect.objectContaining({ name: 'color', isInherited: false })
      ])
    );
  });
});
