import React from 'react';
import { act, cleanup, renderHook, screen } from '@testing-library/react';

import { MntToastProvider, useMntToast } from './Toast';

const renderToastHook = () =>
  renderHook(() => useMntToast(), {
    wrapper: ({ children }) => <MntToastProvider>{children}</MntToastProvider>
  });

describe('MntToastProvider', () => {
  afterEach(() => {
    cleanup();
    vi.useRealTimers();
  });

  it('removes the oldest toast first when more than 5 are shown', () => {
    const { result } = renderToastHook();

    act(() => {
      for (let index = 1; index <= 6; index++) {
        result.current.show({ title: `Toast ${index}`, durationMs: null });
      }
    });

    expect(screen.queryByText('Toast 1')).not.toBeInTheDocument();
    expect(screen.getByText('Toast 2')).toBeInTheDocument();
    expect(screen.getByText('Toast 6')).toBeInTheDocument();
    expect(screen.getAllByRole('button', { name: 'Dismiss notification' })).toHaveLength(5);
  });

  it('dismisses a toast after 5 000 ms by default and keeps it when durationMs is null', () => {
    vi.useFakeTimers();
    const { result } = renderToastHook();

    act(() => {
      result.current.show({ title: 'Saved' });
      result.current.show({ title: 'Still here', durationMs: null });
    });
    act(() => vi.advanceTimersByTime(4_999));

    expect(screen.getByText('Saved')).toBeInTheDocument();

    act(() => vi.advanceTimersByTime(1));

    expect(screen.queryByText('Saved')).not.toBeInTheDocument();
    expect(screen.getByText('Still here')).toBeInTheDocument();
  });
});
