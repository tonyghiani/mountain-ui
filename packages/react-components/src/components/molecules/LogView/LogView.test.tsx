import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';

import { MntLogView } from './LogView';

const CLIENT_HEIGHT = 100;

// jsdom has no layout, so the log gets a fake height that follows the text and a writable scrollTop.
function stubLayout(element: HTMLElement) {
  let scrollTop = 0;
  Object.defineProperty(element, 'clientHeight', { configurable: true, value: CLIENT_HEIGHT });
  Object.defineProperty(element, 'scrollHeight', {
    configurable: true,
    get: () => element.textContent.split('\n').length * 10
  });
  Object.defineProperty(element, 'scrollTop', {
    configurable: true,
    get: () => scrollTop,
    set: (value: number) => {
      scrollTop = Math.min(value, Math.max(0, element.scrollHeight - CLIENT_HEIGHT));
    }
  });
}

const lines = (count: number) =>
  Array.from({ length: count }, (_, index) => `line ${index}`).join('\n');

function renderLog(props: Partial<React.ComponentProps<typeof MntLogView>> = {}) {
  const onFollowChange = vi.fn();
  const view = render(
    <MntLogView
      aria-label='Build log'
      text={lines(100)}
      onFollowChange={onFollowChange}
      {...props}
    />
  );
  const log = screen.getByRole('region', { name: 'Build log' });
  stubLayout(log);

  return { ...view, log, onFollowChange };
}

describe('MntLogView', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('stays at the bottom when a shorter text replaces the old one while following', () => {
    const { log, rerender, onFollowChange } = renderLog();

    rerender(
      <MntLogView aria-label='Build log' text={lines(30)} onFollowChange={onFollowChange} />
    );
    fireEvent.scroll(log);

    expect(log.scrollTop).toBe(200);
    expect(onFollowChange).not.toHaveBeenCalled();
  });

  it('stops following on a wheel scroll up even when new text lands before the scroll event', () => {
    const { log, rerender, onFollowChange } = renderLog();

    fireEvent.wheel(log, { deltaY: -40 });
    rerender(
      <MntLogView aria-label='Build log' text={lines(120)} onFollowChange={onFollowChange} />
    );

    expect(onFollowChange).toHaveBeenCalledWith(false);
    expect(screen.queryByRole('button', { name: 'Jump to end' })).not.toBeNull();
  });

  it('resumes following and focuses the log when Jump to end is clicked', () => {
    const { log, onFollowChange } = renderLog();
    log.scrollTop = 0;
    fireEvent.scroll(log);

    fireEvent.click(screen.getByRole('button', { name: 'Jump to end' }));

    expect(onFollowChange).toHaveBeenLastCalledWith(true);
    expect(document.activeElement).toBe(log);
    expect(log.scrollTop).toBe(900);
    expect(screen.queryByRole('button', { name: 'Jump to end' })).toBeNull();
  });

  it('returns to the bottom on a container resize only while following', () => {
    // Like the real observer, the stub only reports resizes of an element it is still observing.
    const observed = new Map<Element, () => void>();
    vi.stubGlobal(
      'ResizeObserver',
      class {
        constructor(private callback: () => void) {}
        observe(element: Element) {
          observed.set(element, this.callback);
        }
        disconnect() {
          observed.clear();
        }
      }
    );
    const { log } = renderLog();
    // A shorter container leaves scrollTop where it was, away from the new bottom.
    const resizeAwayFromBottom = () => {
      log.scrollTop = 500;
      observed.get(log)?.();
    };

    resizeAwayFromBottom();

    expect(log.scrollTop).toBe(900);

    fireEvent.wheel(log, { deltaY: -100 });
    resizeAwayFromBottom();

    expect(log.scrollTop).toBe(500);
  });

  it('renders where ResizeObserver does not exist', () => {
    vi.stubGlobal('ResizeObserver', undefined);

    const { log } = renderLog();

    expect(log.textContent).toBe(lines(100));
  });
});
