import { localizeDigits } from '@panel/utils';
import { motion } from 'motion/react';
import { useLocale } from 'next-intl';

interface Props {
  isScroll?: boolean;
  content?: string;
}

export default function PageTitle({ isScroll, content }: Props) {
  const locale = useLocale();

  return (
    !!content && (
      <motion.p
        initial={{ opacity: 0 }}
        animate={{
          opacity: isScroll ? '100%' : '0%',
        }}
        transition={{
          type: 'spring',
          ease: 'easeOut',
          opacity: { duration: 0.1 },
        }}
        className="max-w-[100px] truncate overflow-hidden text-sm/normal font-bold text-ellipsis whitespace-nowrap"
      >
        {localizeDigits(locale, content)}
      </motion.p>
    )
  );
}
