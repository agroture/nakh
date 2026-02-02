import { cn } from '@panel/utils';

interface Props {
  className?: string;
  head: {
    title: React.ReactNode;
    description?: React.ReactNode;
  };
}

export default function ItemHead({ head, className }: Props) {
  return (
    <div
      className={cn(
        'flex h-full flex-col items-start justify-center gap-1',
        className,
      )}
    >
      <div className="text-primary text-sm font-semibold tracking-tight dark:text-slate-50">
        {head.title}
      </div>
      {!!head.description && (
        <div className="text-muted-foreground dark: text-xs leading-none font-normal dark:text-slate-400">
          {head.description}
        </div>
      )}
    </div>
  );
}
