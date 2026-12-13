'use client';

import { MntButton, MntParagraph } from '@mountain-ui/react-components';
import { useFontSize } from '@mountain-ui/react-hooks';

export function FontSizeExample() {
  const [fontSize, { increase, decrease, reset }] = useFontSize();

  return (
    <div
      data-testid='font-size-example'
      style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}
    >
      <MntParagraph style={{ fontSize: fontSize + 'px' }}>Sample text at {fontSize}px</MntParagraph>
      <MntButton onClick={increase}>Increase</MntButton>
      <MntButton onClick={decrease}>Decrease</MntButton>
      <MntButton onClick={reset}>Reset</MntButton>
    </div>
  );
}
