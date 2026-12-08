import React, { useLayoutEffect, useRef, useState } from 'react';
import mnt from 'react-mnt';
import { MntButton } from 'src/components/atoms';

import { getFollowingAfterScroll } from './follow';

interface LogViewProps {
  /**
   * The log text. It renders as a single `<pre>`, so a text of about 1 MiB stays cheap to update.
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

  // Runs before paint so a growing log never flashes at its old scroll position.
  // `text` is a dependency because every new text moves the bottom.
  useLayoutEffect(() => {
    if (following && textRef.current) {
      textRef.current.scrollTop = textRef.current.scrollHeight;
    }
  }, [following, text]);

  const handleScroll = (event: React.UIEvent<HTMLPreElement>) => {
    const nextFollowing = getFollowingAfterScroll(following, event.currentTarget);

    if (nextFollowing !== following) {
      setFollowing(nextFollowing);
    }
  };

  // The button unmounts once following resumes, so focus moves to the log instead of dropping to the body.
  const handleJumpToEnd = () => {
    setFollowing(true);
    textRef.current?.focus();
  };

  return (
    <StyledLogView {...props}>
      {Boolean(truncatedNotice) && <div className='mnt-log-view-notice'>{truncatedNotice}</div>}
      <StyledLogText
        ref={textRef}
        className={wrap ? 'mnt-log-view-text-wrap' : undefined}
        role='region'
        tabIndex={0}
        aria-label={ariaLabel}
        onScroll={handleScroll}
      >
        {text}
      </StyledLogText>
      {!following && (
        <MntButton size='s' className='mnt-log-view-jump' onClick={handleJumpToEnd}>
          {jumpToEndLabel}
        </MntButton>
      )}
    </StyledLogView>
  );
};

MntLogView.displayName = 'MntLogView';
