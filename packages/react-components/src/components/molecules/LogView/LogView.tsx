import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import mnt from 'react-mnt';
import { MntButton } from '../../atoms/Button';

import { getFollowingAfterScroll, isScrollUpKey } from './follow';

interface LogViewProps {
  /**
   * The log text. It renders as a single `<pre>` with no element per line, so a text of about 1 MiB stays one text node.
   */
  text: string;
  /**
   * Accessible name of the scrollable log region
   */
  'aria-label': string;
  /**
   * Controlled following state: when true the view stays at the bottom as the text grows.
   * Leave it undefined to let the component manage it, starting on.
   */
  isFollowing?: boolean;
  /**
   * Called when the user scrolls up (false) or clicks "Jump to end" (true)
   */
  onFollowChange?: (isFollowing: boolean) => void;
  /**
   * Wrap long lines instead of scrolling horizontally
   */
  wrap?: boolean;
  /**
   * Optional node shown above the text, for example to say the log was cut
   */
  truncatedNotice?: React.ReactNode;
  /**
   * Label of the button that scrolls to the end and resumes following
   */
  jumpToEndLabel?: string;
}

const StyledLogView = mnt('div')`
  mnt-log-view
`;

const StyledLogText = mnt('pre')`
  mnt-log-view-text
`;

export type MntLogViewProps = LogViewProps &
  Omit<React.ComponentPropsWithRef<typeof StyledLogView>, keyof LogViewProps | 'children'>;

/**
 * Log viewer that follows the end of a growing text, like `tail -f`.
 * Scrolling up stops following; the "Jump to end" button resumes it.
 */
export const MntLogView = ({
  text,
  'aria-label': ariaLabel,
  isFollowing,
  onFollowChange,
  wrap = false,
  truncatedNotice,
  jumpToEndLabel = 'Jump to end',
  ...props
}: MntLogViewProps) => {
  const textRef = useRef<HTMLPreElement>(null);
  const [isFollowingUncontrolled, setFollowingUncontrolled] = useState(true);
  const following = isFollowing ?? isFollowingUncontrolled;

  const setFollowing = (next: boolean) => {
    if (isFollowing === undefined) {
      setFollowingUncontrolled(next);
    }
    onFollowChange?.(next);
  };

  const hasNotice = Boolean(truncatedNotice);

  // Runs before paint so a growing log never flashes at its old scroll position.
  // `text`, `wrap` and `hasNotice` are dependencies because each one moves the bottom.
  useLayoutEffect(() => {
    if (following && textRef.current) {
      textRef.current.scrollTop = textRef.current.scrollHeight;
    }
  }, [following, text, wrap, hasNotice]);

  // A resize moves the bottom without changing any prop.
  useEffect(() => {
    const element = textRef.current;
    if (!following || !element || typeof ResizeObserver === 'undefined') {
      return;
    }

    const observer = new ResizeObserver(() => {
      element.scrollTop = element.scrollHeight;
    });
    observer.observe(element);

    return () => observer.disconnect();
  }, [following]);

  const stopFollowing = () => {
    if (following) {
      setFollowing(false);
    }
  };

  // A scroll event can arrive after a text update has already pinned the view back to the bottom,
  // so wheel and keyboard intent stop following before the position is read.
  const handleWheel = (event: React.WheelEvent<HTMLPreElement>) => {
    if (event.deltaY < 0) {
      stopFollowing();
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLPreElement>) => {
    if (isScrollUpKey(event.key)) {
      stopFollowing();
    }
  };

  const handleScroll = (event: React.UIEvent<HTMLPreElement>) => {
    if (!getFollowingAfterScroll(following, event.currentTarget)) {
      stopFollowing();
    }
  };

  // The button unmounts once following resumes, so focus moves to the log instead of dropping to the body.
  const handleJumpToEnd = () => {
    setFollowing(true);
    textRef.current?.focus();
  };

  return (
    <StyledLogView {...props}>
      {hasNotice && <div className='mnt-log-view-notice'>{truncatedNotice}</div>}
      <StyledLogText
        ref={textRef}
        className={wrap ? 'mnt-log-view-text-wrap' : undefined}
        role='region'
        tabIndex={0}
        aria-label={ariaLabel}
        onScroll={handleScroll}
        onWheel={handleWheel}
        onKeyDown={handleKeyDown}
      >
        {text}
      </StyledLogText>
      {/* Solid, because the button floats over log text that a translucent fill would let through. */}
      {!following && (
        <MntButton size='s' variant='solid' className='mnt-log-view-jump' onClick={handleJumpToEnd}>
          {jumpToEndLabel}
        </MntButton>
      )}
    </StyledLogView>
  );
};

MntLogView.displayName = 'MntLogView';
