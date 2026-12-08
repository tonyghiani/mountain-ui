---
'@mountain-ui/react-components': minor
---

Add `MntAppShell` and `MntLogView`.

`MntAppShell` lays out a page with `header`, `navigation`, `footer` and main content landmarks, a "Skip to content" link, and a scrolling main area. `MntAppShell.NavItem` renders a link or a button with `isActive` and an optional `badge` count.

`MntLogView` renders a large log text in one `<pre>` and follows its end as it grows. Scrolling up stops following and "Jump to end" resumes it; `isFollowing` and `onFollowChange` make it controlled.
