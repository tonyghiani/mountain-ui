import { vi } from 'vitest';

import { act, renderHook } from '@testing-library/react';

import useEventSource, { UseEventSourceOptions } from './useEventSource';

/**
 * Minimal stand-in for the browser EventSource. Every instance is recorded so a test can
 * drive the latest one and check how many are still open.
 */
class FakeEventSource {
  static readonly CONNECTING = 0;
  static readonly OPEN = 1;
  static readonly CLOSED = 2;
  static instances: FakeEventSource[] = [];

  readonly url: string;
  readonly withCredentials: boolean;
  readyState = FakeEventSource.CONNECTING;
  onopen: (() => void) | null = null;
  onerror: (() => void) | null = null;
  private listeners = new Map<string, Set<(event: MessageEvent) => void>>();

  constructor(url: string, init?: EventSourceInit) {
    this.url = url;
    this.withCredentials = Boolean(init?.withCredentials);
    FakeEventSource.instances.push(this);
  }

  static latest() {
    return FakeEventSource.instances[FakeEventSource.instances.length - 1];
  }

  static openCount() {
    return FakeEventSource.instances.filter(source => source.readyState !== FakeEventSource.CLOSED)
      .length;
  }

  addEventListener(type: string, listener: (event: MessageEvent) => void) {
    const typeListeners = this.listeners.get(type) ?? new Set();
    typeListeners.add(listener);
    this.listeners.set(type, typeListeners);
  }

  removeEventListener(type: string, listener: (event: MessageEvent) => void) {
    this.listeners.get(type)?.delete(listener);
  }

  close() {
    this.readyState = FakeEventSource.CLOSED;
  }

  open() {
    this.readyState = FakeEventSource.OPEN;
    this.onopen?.();
  }

  emit(type: string, data: string, lastEventId = '') {
    if (this.readyState === FakeEventSource.CLOSED) return;
    const event = new MessageEvent(type, { data, lastEventId });
    this.listeners.get(type)?.forEach(listener => listener(event));
  }

  /** Simulates the server dropping the stream: the browser gives up and closes it. */
  fail() {
    this.readyState = FakeEventSource.CLOSED;
    this.onerror?.();
  }
}

const makeOptions = (overrides: Partial<UseEventSourceOptions> = {}): UseEventSourceOptions => ({
  url: 'https://example.test/stream?run=1',
  eventTypes: ['log'],
  onEvent: vi.fn(),
  ...overrides
});

const renderEventSource = (overrides: Partial<UseEventSourceOptions> = {}) =>
  renderHook((options: UseEventSourceOptions) => useEventSource(options), {
    initialProps: makeOptions(overrides)
  });

describe('useEventSource hook', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    FakeEventSource.instances = [];
    vi.stubGlobal('EventSource', FakeEventSource);
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it('parses JSON data, falls back to the raw string, and tracks the last event id', () => {
    const onEvent = vi.fn();
    const { result } = renderEventSource({ eventTypes: ['log', 'status'], onEvent });

    expect(result.current.status).toBe('connecting');
    act(() => FakeEventSource.latest().open());
    expect(result.current.status).toBe('open');

    act(() => FakeEventSource.latest().emit('log', '{"line":"hello"}', '7'));
    act(() => FakeEventSource.latest().emit('status', 'not json', '8'));
    act(() => FakeEventSource.latest().emit('ignored', '"x"', '9'));

    expect(onEvent.mock.calls).toEqual([
      [{ type: 'log', data: { line: 'hello' }, lastEventId: '7' }],
      [{ type: 'status', data: 'not json', lastEventId: '8' }]
    ]);
    expect(result.current.lastEventId).toBe('8');
  });

  it('reconnects with doubling backoff capped at 30 s, resuming from the last event id', () => {
    renderEventSource();

    act(() => FakeEventSource.latest().open());
    act(() => FakeEventSource.latest().emit('log', '1', '42'));

    const expectedDelays = [1_000, 2_000, 4_000, 8_000, 16_000, 30_000, 30_000];
    expectedDelays.forEach(delay => {
      const sourceCount = FakeEventSource.instances.length;
      act(() => FakeEventSource.latest().fail());

      act(() => vi.advanceTimersByTime(delay - 1));
      expect(FakeEventSource.instances).toHaveLength(sourceCount);
      act(() => vi.advanceTimersByTime(1));
      expect(FakeEventSource.instances).toHaveLength(sourceCount + 1);
    });

    expect(FakeEventSource.latest().url).toBe('https://example.test/stream?run=1&cursor=42');

    // A successful open resets the backoff.
    act(() => FakeEventSource.latest().open());
    act(() => FakeEventSource.latest().fail());
    act(() => vi.advanceTimersByTime(1_000));
    expect(FakeEventSource.latest().readyState).toBe(FakeEventSource.CONNECTING);
    expect(FakeEventSource.openCount()).toBe(1);
  });

  it('calls the latest onEvent after a reconnect without reopening the stream when it changes', () => {
    const firstOnEvent = vi.fn();
    const latestOnEvent = vi.fn();
    const { rerender } = renderEventSource({ onEvent: firstOnEvent });

    act(() => FakeEventSource.latest().open());
    act(() => FakeEventSource.latest().fail());

    rerender(makeOptions({ onEvent: latestOnEvent }));
    expect(FakeEventSource.instances).toHaveLength(1);

    act(() => vi.advanceTimersByTime(1_000));
    expect(FakeEventSource.instances).toHaveLength(2);
    expect(FakeEventSource.openCount()).toBe(1);

    act(() => FakeEventSource.latest().emit('log', '"after reconnect"', '3'));

    expect(firstOnEvent).not.toHaveBeenCalled();
    expect(latestOnEvent).toHaveBeenCalledWith({
      type: 'log',
      data: 'after reconnect',
      lastEventId: '3'
    });
  });

  it('closes the stream and cancels a pending reconnect when disabled', () => {
    const { result, rerender } = renderEventSource();

    act(() => FakeEventSource.latest().fail());
    rerender(makeOptions({ enabled: false }));
    act(() => vi.advanceTimersByTime(60_000));

    expect(FakeEventSource.instances).toHaveLength(1);
    expect(result.current.status).toBe('closed');

    rerender(makeOptions({ enabled: true }));
    expect(FakeEventSource.instances).toHaveLength(2);
    expect(FakeEventSource.openCount()).toBe(1);
  });

  it('closes the stream on unmount', () => {
    const { unmount } = renderEventSource();

    unmount();

    expect(FakeEventSource.openCount()).toBe(0);
  });

  it('leaves a stream the browser is still retrying to the browser', () => {
    const { result } = renderEventSource();

    act(() => FakeEventSource.latest().onerror?.());
    act(() => vi.advanceTimersByTime(60_000));

    expect(FakeEventSource.instances).toHaveLength(1);
    expect(FakeEventSource.latest().readyState).toBe(FakeEventSource.CONNECTING);
    expect(result.current.status).toBe('connecting');
  });

  it('reports closed when EventSource is not available', () => {
    vi.stubGlobal('EventSource', undefined);

    const { result } = renderEventSource();

    expect(result.current.status).toBe('closed');
  });
});
