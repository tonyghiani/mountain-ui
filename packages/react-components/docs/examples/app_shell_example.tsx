'use client';

import React from 'react';
import { MntAppShell, MntHeading, MntParagraph, MntText } from '@mountain-ui/react-components';

/** Demonstrates the public AppShell composition shared by Storybook and the documentation. */
export function AppShellExample() {
  const navigation = (
    <>
      <MntAppShell.NavItem href='#overview' isActive>
        Overview
      </MntAppShell.NavItem>
      <MntAppShell.NavItem href='#activity' badge={3}>
        Activity
      </MntAppShell.NavItem>
      <MntAppShell.NavItem href='#settings'>Settings</MntAppShell.NavItem>
    </>
  );

  return (
    <MntAppShell
      data-testid='app-shell-example'
      className='docs-example-shell'
      navigation={navigation}
      navigationLabel='Example application'
      header={
        <div className='px-4 py-3'>
          <MntText bold>Field notes</MntText>
        </div>
      }
      footer={<MntParagraph className='px-4 py-2 text-caption'>All systems connected</MntParagraph>}
    >
      <div className='grid gap-8 p-6'>
        <section id='overview'>
          <MntHeading variant='h2'>Overview</MntHeading>
          <MntParagraph>
            The navigation, header, footer, and scrolling main area use the same AppShell as the
            documentation website.
          </MntParagraph>
        </section>
        <section id='activity'>
          <MntHeading variant='h2'>Activity</MntHeading>
          <MntParagraph>Recent changes appear here as the application evolves.</MntParagraph>
        </section>
        <section id='settings'>
          <MntHeading variant='h2'>Settings</MntHeading>
          <MntParagraph>
            Application preferences and connected services live in this region.
          </MntParagraph>
        </section>
      </div>
    </MntAppShell>
  );
}
