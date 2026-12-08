import React from 'react';
import { cleanup, render, screen } from '@testing-library/react';
import { userEvent } from 'storybook/test';

import { MntAccordion } from './Accordion';

const renderAccordion = (props: { expanded?: boolean; onClick: () => void }) => {
  render(
    <MntAccordion {...props}>
      <MntAccordion.Summary>Show more</MntAccordion.Summary>
      <MntAccordion.Detail style={{ color: 'red' }}>Details</MntAccordion.Detail>
    </MntAccordion>
  );

  const summary = screen.getByRole('button', { name: 'Show more' });
  const detail = document.getElementById(summary.getAttribute('aria-controls')!)!;

  return { summary, detail };
};

describe('MntAccordion', () => {
  afterEach(cleanup);

  it('toggles on Enter and Space, keeping the collapsed detail inert', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    const { summary, detail } = renderAccordion({ onClick });

    expect(summary.getAttribute('aria-expanded')).toBe('false');
    expect(detail.hasAttribute('inert')).toBe(true);
    // A caller's style must not undo the collapse.
    expect(detail.style.height).toBe('0px');

    await user.tab();
    await user.keyboard('{Enter}');

    expect(summary.getAttribute('aria-expanded')).toBe('true');
    expect(detail.hasAttribute('inert')).toBe(false);

    await user.keyboard(' ');

    expect(summary.getAttribute('aria-expanded')).toBe('false');
    expect(onClick).toHaveBeenCalledTimes(2);
  });

  it('reports the click without toggling itself when controlled', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    const { summary } = renderAccordion({ expanded: false, onClick });

    await user.click(summary);

    expect(onClick).toHaveBeenCalledTimes(1);
    expect(summary.getAttribute('aria-expanded')).toBe('false');
  });
});
