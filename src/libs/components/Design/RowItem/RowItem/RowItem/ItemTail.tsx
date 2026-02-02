import { cn } from '@panel/utils';

interface Props {
  className?: string;
  tail: React.ReactNode;
}

export default function ItemTail({ tail, className }: Props) {
  return (
    <div
      className={cn(
        'text-secondary flex items-center justify-center text-sm',
        className,
      )}
    >
      {tail}
    </div>
  );
}
