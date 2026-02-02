import { getMessageOptionsPosition } from '@chat/utils';
import { cn } from '@panel/utils';
import { CopyIcon, EditIcon, ReplyIcon, TrashIcon } from 'lucide-react';
import { AnimatePresence, motion, type Variants } from 'motion/react';
import { useTranslations } from 'next-intl';

import { createPortal } from 'react-dom';

import { OptionItem } from './OptionItem';

interface Props {
  id: number;
  isPressed: boolean;
  anchorRect: DOMRect | null;
  onMessageOption?: React.MouseEventHandler;
}

const variants: Variants = {
  initial: { opacity: 0, y: -8 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
};

const optionItems = {
  reply: <ReplyIcon className="size-4" />,
  copy: <CopyIcon className="size-4" />,
  delete: <TrashIcon className="size-4" />,
  edit: <EditIcon className="size-4" />,
} as const;

export function HoldMessageOptions({
  id,
  isPressed,
  anchorRect,
  onMessageOption,
}: Props) {
  const t = useTranslations('chat.main.messageOptions');

  if (!isPressed || !anchorRect) return null;

  const position = getMessageOptionsPosition(anchorRect);

  return createPortal(
    <AnimatePresence>
      <motion.div
        style={{
          position: 'fixed',
          top: position.top,
          left: position.left,
          zIndex: 999,
        }}
        className={cn(
          'bg-sail-200 w-40 divide-y rounded-2xl px-2',
          'dark:divide-slate-500 dark:bg-linear-to-bl dark:from-slate-600 dark:to-slate-700',
        )}
        variants={variants}
        initial="initial"
        animate="animate"
        exit="exit"
        transition={{ type: 'tween', ease: 'easeOut', duration: 0.18 }}
      >
        {Object.entries(optionItems).map(([key, icon]) => (
          <OptionItem
            key={key}
            id={id}
            type={key}
            icon={icon}
            innerText={t(key as any)}
            onClick={onMessageOption}
          />
        ))}
      </motion.div>
    </AnimatePresence>,
    document.getElementById('overlay-root')!,
  );
}
