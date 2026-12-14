'use client';

import { MntHeading } from '@mountain-ui/react-components';

export function HeadingExample() {
  return (
    <div data-testid='heading-example'>
      <MntHeading variant='h1'>Heading level 1</MntHeading>
      <MntHeading variant='h2'>Heading level 2</MntHeading>
      <MntHeading variant='h3'>Heading level 3</MntHeading>
      <MntHeading variant='h4'>Heading level 4</MntHeading>
      <MntHeading variant='h5'>Heading level 5</MntHeading>
      <MntHeading variant='h6'>Heading level 6</MntHeading>
    </div>
  );
}
