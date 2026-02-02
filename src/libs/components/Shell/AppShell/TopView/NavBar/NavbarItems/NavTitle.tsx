import { cn } from '@panel/utils';

interface Props {
  hasPrevPath?: boolean;
  content?: React.ReactNode;
}

export default function NavTitle({ hasPrevPath, content }: Props) {
  return (
    !!content && (
      <div
        style={{ fontVariationSettings: `"dots" 3` }}
        className={cn(
          'text-primary z-30 ps-4 text-center text-lg font-bold dark:text-slate-400',
          hasPrevPath &&
            'xs:rtl:text-lg pointer-events-none absolute left-1/2 -translate-x-1/2 ps-0',
        )}
      >
        {content}
      </div>
    )
  );
}
