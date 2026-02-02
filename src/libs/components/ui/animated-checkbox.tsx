import { cn } from '@panel/utils';
import { motion } from 'motion/react';

interface Props {
  checked: boolean;
  className?: string;
}

export function AnimatedCheckbox({ checked, className }: Props) {
  return (
    <div
      className={cn(
        'flex size-6 cursor-pointer items-center justify-center rounded-lg fill-transparent',
        className,
      )}
    >
      <motion.svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        initial={false}
        animate={checked ? 'visible' : 'hidden'}
        className="flex flex-col items-center justify-center"
      >
        {/* Checkbox Background */}
        <motion.rect
          x="2"
          y="2"
          width="20"
          height="20"
          rx="6"
          strokeWidth="1.5"
          strokeLinejoin="round"
          strokeLinecap="round"
          transition={{ duration: 0.2 }}
        />

        {/* Checkmark Animation */}
        <motion.path
          d="M7 12l3 3 5-6"
          fill="transparent"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          variants={{
            hidden: { pathLength: 0, opacity: 0 },
            visible: {
              pathLength: 1,
              opacity: 1,
              transition: { duration: 0.3, ease: 'easeInOut' },
            },
          }}
        />
      </motion.svg>
    </div>
  );
}
