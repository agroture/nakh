import { useReplyGesture } from '@chat/hooks';
import { useLongPress } from '@chat/hooks/useLongPress';
import { cn, getLanguageDirection, vibrateDevice } from '@panel/utils';
import { motion } from 'motion/react';
import { useLocale } from 'next-intl';

import { useRef, useState } from 'react';

import { HoldMessageOptions } from './HoldMessageOptions';

interface Props {
  id?: number;
  direction: string;
  isPressed?: boolean;
  isFirstMessage: boolean;
  children: React.ReactNode;
  onReply: () => void;
  onLongPress?: () => void;
  onMessageOption?: React.MouseEventHandler;
}

export function MessageCard({
  id,
  children,
  direction,
  isFirstMessage,
  isPressed = false,
  onReply,
  onLongPress,
  onMessageOption,
}: Props) {
  const locale = useLocale();
  const messageRef = useRef<HTMLDivElement>(null);
  const [anchorRect, setAnchorRect] = useState<DOMRect | null>(null);

  const bind = useLongPress({
    onLongPress: () => {
      if (!messageRef.current) return;
      vibrateDevice();
      setAnchorRect(messageRef.current.getBoundingClientRect());
      onLongPress?.();
    },
  });

  const { motionProps } = useReplyGesture({
    onReply: () => {
      if (isPressed) return;
      vibrateDevice();
      onReply();
    },
  });

  return (
    <div className="relative flex size-full flex-col gap-2">
      <motion.div
        ref={messageRef}
        {...bind}
        {...motionProps}
        dir={getLanguageDirection(locale)}
        className={cn(
          'bg-sail-200 z-10 w-fit max-w-[70%] min-w-[45%]',
          'flex cursor-pointer flex-col gap-1.5 rounded-2xl p-2 pb-1 text-sm font-light select-none',
          'dark:bg-linear-to-bl dark:from-slate-600 dark:to-slate-700',
          direction === 'ltr' && 'rounded-se-none',
          direction === 'rtl' && 'rounded-ss-none',
          !isFirstMessage && 'rounded-2xl',
          isPressed && 'z-30',
        )}
      >
        {children}
      </motion.div>

      {id != undefined && (
        <HoldMessageOptions
          id={id}
          isPressed={isPressed}
          anchorRect={anchorRect}
          onMessageOption={onMessageOption}
        />
      )}
    </div>
  );
}
