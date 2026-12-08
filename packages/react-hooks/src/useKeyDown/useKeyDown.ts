import useEventListener from '../useEventListener';

// Named `KeyboardEvent.key` values offered as completions; any other string is accepted too.
type KeyUnion =
  | 'Alt'
  | 'ArrowDown'
  | 'ArrowLeft'
  | 'ArrowRight'
  | 'ArrowUp'
  | 'Backspace'
  | 'CapsLock'
  | 'ContextMenu'
  | 'Control'
  | 'Delete'
  | 'End'
  | 'Enter'
  | 'Escape'
  | 'F1'
  | 'F2'
  | 'F3'
  | 'F4'
  | 'F5'
  | 'F6'
  | 'F7'
  | 'F8'
  | 'F9'
  | 'F10'
  | 'F11'
  | 'F12'
  | 'Home'
  | 'Insert'
  | 'Meta'
  | 'PageDown'
  | 'PageUp'
  | 'Shift'
  | 'Tab'
  | (string & {});

function useKeyDown(key: KeyUnion, callback: (_event: KeyboardEvent) => void) {
  useEventListener('keydown', event => event.key === key && callback(event));
}

export default useKeyDown;
