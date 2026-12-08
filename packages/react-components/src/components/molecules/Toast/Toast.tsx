import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState
} from 'react';
import mnt from 'react-mnt';
import { MntIconButton } from '../../atoms/Button';
import { DismissIcon } from '../../atoms/Alert/DismissIcon';

export const TOAST_COLORS = {
  info: 'mnt-toast-info',
  success: 'mnt-toast-success',
  warning: 'mnt-toast-warning',
  danger: 'mnt-toast-danger'
} as const;

const MAX_VISIBLE_TOASTS = 5;
const DEFAULT_DURATION_MS = 5_000;

export type MntToastColor = keyof typeof TOAST_COLORS;

export interface MntToastOptions {
  /**
   * Toast title
   */
  title: React.ReactNode;
  /**
   * Optional text under the title
   */
  message?: React.ReactNode;
  /**
   * Toast color, `info` by default
   */
  color?: MntToastColor;
  /**
   * Time before the toast dismisses itself, 5 000 ms by default. `null` keeps it until dismissed.
   */
  durationMs?: number | null;
}

export interface MntToastApi {
  /**
   * Shows a toast and returns its id
   */
  show: (options: MntToastOptions) => string;
  /**
   * Removes the toast with the given id
   */
  dismiss: (id: string) => void;
}

interface ToastEntry extends MntToastOptions {
  id: string;
}

const ToastContext = createContext<MntToastApi | null>(null);

const ToastRegion = mnt('div')`
  mnt-toast-region
`;

interface ToastContainerProps {
  color: MntToastColor;
}

const ToastContainer = mnt('div')<ToastContainerProps>`
  mnt-toast
  ${({ color }) => TOAST_COLORS[color]}
`;

export interface MntToastProviderProps extends React.ComponentProps<typeof ToastRegion> {
  /**
   * Accessible label of the region that announces the toasts
   */
  label?: string;
  /**
   * Accessible label of each toast's dismiss button
   */
  dismissLabel?: string;
}

/**
 * Provides `useMntToast` to its children and renders their toasts in a polite live region,
 * at most 5 at a time: showing a sixth removes the oldest.
 */
export const MntToastProvider = ({
  children,
  label = 'Notifications',
  dismissLabel = 'Dismiss notification',
  ...props
}: MntToastProviderProps) => {
  const [toasts, setToasts] = useState<ToastEntry[]>([]);
  const idPrefix = useId();
  const toastCount = useRef(0);

  // Stable so each toast's timer effect does not restart when the provider re-renders.
  const dismiss = useCallback((id: string) => {
    setToasts(current => current.filter(toast => toast.id !== id));
  }, []);

  // Stable so the context value below stays stable.
  const show = useCallback(
    (options: MntToastOptions) => {
      toastCount.current += 1;
      const id = `${idPrefix}-${toastCount.current}`;

      setToasts(current => [...current, { ...options, id }].slice(-MAX_VISIBLE_TOASTS));

      return id;
    },
    [idPrefix]
  );

  // Stable so consumers of useMntToast do not re-render when the toast list changes.
  const api = useMemo(() => ({ show, dismiss }), [show, dismiss]);

  return (
    <ToastContext.Provider value={api}>
      {children}
      <ToastRegion role='region' aria-live='polite' aria-label={label} {...props}>
        {toasts.map(toast => (
          <Toast key={toast.id} {...toast} dismissLabel={dismissLabel} onDismiss={dismiss} />
        ))}
      </ToastRegion>
    </ToastContext.Provider>
  );
};

MntToastProvider.displayName = 'MntToastProvider';

interface ToastProps extends ToastEntry {
  dismissLabel: string;
  onDismiss: (id: string) => void;
}

const Toast = ({
  id,
  title,
  message,
  color = 'info',
  durationMs = DEFAULT_DURATION_MS,
  dismissLabel,
  onDismiss
}: ToastProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const isPaused = isHovered || isFocused;

  // The timer lives with the toast, so a toast removed early (dismissed or pushed out) clears it.
  // Hover and focus pause it so there is time to read the toast or reach its dismiss button;
  // leaving restarts the full duration.
  useEffect(() => {
    if (durationMs === null || isPaused) {
      return;
    }

    const timeout = setTimeout(() => onDismiss(id), durationMs);

    return () => clearTimeout(timeout);
  }, [id, durationMs, isPaused, onDismiss]);

  const handleBlur = (event: React.FocusEvent<HTMLDivElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget)) setIsFocused(false);
  };

  return (
    <ToastContainer
      color={color}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsFocused(true)}
      onBlur={handleBlur}
    >
      <div className='mnt-toast-body'>
        <p className='mnt-toast-title'>{title}</p>
        {!!message && <p className='mnt-toast-message'>{message}</p>}
      </div>
      <MntIconButton
        variant='text'
        size='s'
        color='disabled'
        icon={<DismissIcon />}
        onClick={() => onDismiss(id)}
        aria-label={dismissLabel}
      />
    </ToastContainer>
  );
};

/**
 * Returns `show` and `dismiss` for the nearest `MntToastProvider`.
 * Throws when called outside one.
 */
export const useMntToast = (): MntToastApi => {
  const api = useContext(ToastContext);

  if (!api) {
    throw new Error('useMntToast must be used within a MntToastProvider');
  }

  return api;
};
