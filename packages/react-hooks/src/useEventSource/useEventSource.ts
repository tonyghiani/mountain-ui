import { useEffect, useRef, useState } from 'react';

/** Connection state of the stream. */
export type EventSourceStatus = 'connecting' | 'open' | 'closed';

/** An event passed to `onEvent`. */
export interface EventSourceEvent {
  /** Event type the server sent, one of the requested `eventTypes`. */
  type: string;
  /** Event data parsed as JSON, or the raw string when it is not valid JSON. */
  data: unknown;
  /** Id the server sent with the event, empty when it sent none. */
  lastEventId: string;
}

/** Options for `useEventSource`. */
export interface UseEventSourceOptions {
  /** Stream URL, absolute or relative to the page. */
  url: string;
  /** Opens the stream when true and closes it when false. Defaults to true. */
  enabled?: boolean;
  /** Event types to listen to. Use `'message'` for events sent without an `event:` field. */
  eventTypes: string[];
  /** Called for every event. Changing it does not reopen the stream. */
  onEvent: (event: EventSourceEvent) => void;
  /** Sends cookies with cross-origin requests. Defaults to false. */
  withCredentials?: boolean;
}

/** State returned by `useEventSource`. */
export interface UseEventSourceResult {
  /** `'connecting'` while opening and while waiting to reconnect, `'closed'` once disabled. */
  status: EventSourceStatus;
  /** Id of the last event received, `null` before the first one. */
  lastEventId: string | null;
}

const INITIAL_RETRY_DELAY_MS = 1_000;
const MAX_RETRY_DELAY_MS = 30_000;

function parseData(data: string): unknown {
  try {
    return JSON.parse(data);
  } catch {
    return data;
  }
}

function withCursor(url: string, cursor: string | null) {
  if (!cursor) return url;

  const urlWithCursor = new URL(url, window.location.href);
  urlWithCursor.searchParams.set('cursor', cursor);
  return urlWithCursor.toString();
}

/**
 * Subscribes to a server-sent events stream.
 * When the browser gives up on the stream after an error, it reconnects with a backoff that
 * starts at 1 s, doubles up to 30 s and resets once a connection opens. Each reconnect appends
 * `cursor=<lastEventId>` to the URL so the server can replay the events that were missed.
 * The server must resume from the `cursor` param. The browser's own retries, made while the
 * stream is still connecting, carry the standard `Last-Event-ID` header instead, so a server that
 * should replay on those as well has to read that header too.
 *
 * @param options {UseEventSourceOptions}
 * @returns {UseEventSourceResult}
 */
function useEventSource({
  url,
  enabled = true,
  eventTypes,
  onEvent,
  withCredentials = false
}: UseEventSourceOptions): UseEventSourceResult {
  const [status, setStatus] = useState<EventSourceStatus>(enabled ? 'connecting' : 'closed');
  const [lastEventId, setLastEventId] = useState<string | null>(null);

  // Latest ref pattern: listeners always call the current onEvent without reopening the stream.
  const onEventRef = useRef(onEvent);
  useEffect(() => {
    onEventRef.current = onEvent;
  }, [onEvent]);

  // Compare event types by value so an inline array does not reopen the stream on every render.
  // SSE event names cannot contain a line break, so it is a safe separator.
  const eventTypesKey = eventTypes.join('\n');

  useEffect(() => {
    if (!enabled) return;
    if (typeof EventSource === 'undefined') {
      setStatus('closed');
      return;
    }

    const types = eventTypesKey.split('\n').filter(Boolean);
    let source: EventSource | null = null;
    let retryTimer: ReturnType<typeof setTimeout> | undefined;
    let retryDelay = INITIAL_RETRY_DELAY_MS;
    let cursor: string | null = null;

    const handleEvent = (event: MessageEvent<string>) => {
      if (event.lastEventId) {
        cursor = event.lastEventId;
        setLastEventId(event.lastEventId);
      }
      onEventRef.current({
        type: event.type,
        data: parseData(event.data),
        lastEventId: event.lastEventId
      });
    };

    const connect = () => {
      setStatus('connecting');
      const currentSource = new EventSource(withCursor(url, cursor), { withCredentials });
      source = currentSource;

      types.forEach(type => currentSource.addEventListener(type, handleEvent));

      currentSource.onopen = () => {
        retryDelay = INITIAL_RETRY_DELAY_MS;
        setStatus('open');
      };

      currentSource.onerror = () => {
        // While the browser retries on its own the stream stays CONNECTING; only a closed
        // stream needs a reconnect from here.
        if (currentSource.readyState !== EventSource.CLOSED) {
          setStatus('connecting');
          return;
        }

        currentSource.close();
        source = null;
        setStatus('connecting');
        retryTimer = setTimeout(connect, retryDelay);
        retryDelay = Math.min(retryDelay * 2, MAX_RETRY_DELAY_MS);
      };
    };

    connect();

    return () => {
      clearTimeout(retryTimer);
      source?.close();
      setStatus('closed');
    };
  }, [url, enabled, eventTypesKey, withCredentials]);

  return { status, lastEventId };
}

export default useEventSource;
