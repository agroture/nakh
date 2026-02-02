import { PanInfo, useMotionValue, animate } from 'framer-motion';

import { useRef } from 'react';

type UseReplyGestureOptions = {
  onReply: () => void;
  doubleTapDelay?: number;
  dragReplyThreshold?: number;
  edgeGuard?: number;
  tapMoveTolerance?: number;
};

export function useReplyGesture({
  doubleTapDelay = 300,
  dragReplyThreshold = 60,
  edgeGuard = 24,
  tapMoveTolerance = 10,
  onReply,
}: UseReplyGestureOptions) {
  const lastTapRef = useRef(0);
  const isDraggingRef = useRef(false);
  const startPointRef = useRef<{ x: number; y: number } | null>(null);

  const x = useMotionValue(0);

  const snapBack = () => {
    animate(x, 0, { type: 'spring', stiffness: 400, damping: 30 });
  };

  const onTap = () => {
    if (isDraggingRef.current) return;

    const now = Date.now();
    const delta = now - lastTapRef.current;

    if (delta > 0 && delta < doubleTapDelay) {
      onReply();
    }

    lastTapRef.current = now;
  };

  const onPanStart = (_: any, info: PanInfo) => {
    if (info.point.x < edgeGuard) return;

    isDraggingRef.current = true;
    startPointRef.current = info.point;
  };

  const onPan = (_: any, info: PanInfo) => {
    if (!isDraggingRef.current || !startPointRef.current) return;

    const dx = info.offset.x;
    const dy = Math.abs(info.offset.y);

    // HARD BLOCK: left drag
    if (dx < 0) {
      isDraggingRef.current = false;
      snapBack();
      return;
    }

    // vertical scroll wins
    if (dy > dx && dy > tapMoveTolerance) {
      isDraggingRef.current = false;
      snapBack();
    }
  };

  const onPanEnd = (_: any, info: PanInfo) => {
    if (!isDraggingRef.current) {
      snapBack();
      return;
    }

    isDraggingRef.current = false;
    startPointRef.current = null;

    if (info.offset.x >= dragReplyThreshold) {
      onReply();
    }

    snapBack();
  };

  return {
    motionProps: {
      onTap,
      onPanStart,
      onPan,
      onPanEnd,
      drag: 'x' as const,
      dragConstraints: { left: 0, right: dragReplyThreshold + 40 },
      dragElastic: 0.15,
      dragMomentum: false,
      style: { x, touchAction: 'pan-y' },
    },
  };
}
