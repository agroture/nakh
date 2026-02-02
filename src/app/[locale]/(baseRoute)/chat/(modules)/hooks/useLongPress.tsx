import { useRef, useCallback } from 'react';

interface Props {
  delay?: number;
  onLongPress: (e: PointerEvent) => void;
  onClick?: (e: PointerEvent) => void;
}

export function useLongPress({ delay = 500, onLongPress, onClick }: Props) {
  const timerRef = useRef<number | null>(null);
  const longPressTriggered = useRef(false);

  const start = useCallback(
    (e: React.PointerEvent) => {
      longPressTriggered.current = false;

      timerRef.current = window.setTimeout(() => {
        onLongPress(e.nativeEvent);
        longPressTriggered.current = true;
      }, delay);
    },
    [delay, onLongPress],
  );

  const clear = useCallback(
    (e: React.PointerEvent) => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }

      if (!longPressTriggered.current && onClick) {
        onClick(e.nativeEvent);
      }
    },
    [onClick],
  );

  const cancel = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  return {
    onPointerDown: start,
    onPointerUp: clear,
    onPointerLeave: cancel,
    onPointerCancel: cancel,
  };
}
