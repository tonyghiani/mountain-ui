---
'@mountain-ui/react-hooks': minor
'@mountain-ui/utils': minor
---

Add two hooks and three formatters.

- `useEventSource` subscribes to a server-sent events stream, parses each event's data as JSON, and reconnects with backoff after the stream closes, passing `cursor=<lastEventId>` so the server can replay missed events.
- `useClipboard` copies text with the Clipboard API and exposes `isCopied`, which resets after a delay, and `error` when the copy fails.
- `formatRelativeTime` formats a date relative to now ("3 minutes ago", "in 2 hours", "just now").
- `formatDuration` formats milliseconds as "45s", "3m 05s", "1h 02m" or "2d 4h".
- `truncateMiddle` shortens a string to a maximum length with "…" in the middle.
