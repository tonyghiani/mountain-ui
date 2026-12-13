'use client';

import { MntRangeInput } from '@mountain-ui/react-components';

export function RangeInputExample() {
  return (
    <div data-testid='range-input-example' style={{ maxWidth: '32rem' }}>
      <MntRangeInput min={0} max={100} step={1} defaultValue={50} />
    </div>
  );
}
