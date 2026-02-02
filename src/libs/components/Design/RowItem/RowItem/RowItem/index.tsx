import { cn } from '@panel/utils';

import ItemHead from './ItemHead';
import ItemTail from './ItemTail';

interface Props {
  disabled?: boolean;
  tail?: React.ReactNode;
  head: {
    title: React.ReactNode;
    description?: React.ReactNode;
  };
  classNames?: {
    main?: string;
    head?: string;
    tail?: string;
  };
  onClick?: () => void;
}

export function RowItem({
  tail,
  head,
  classNames,
  disabled = false,
  onClick,
}: Props) {
  function cardClickHandler() {
    if (disabled || onClick == undefined) return;
    onClick();
  }

  return (
    <section
      className={cn(
        'flex w-full items-center justify-between py-2',
        !!onClick && 'cursor-pointer',
        classNames?.main,
      )}
      onClick={cardClickHandler}
    >
      <ItemHead head={head} className={classNames?.tail} />
      <ItemTail tail={tail} className={classNames?.tail} />
    </section>
  );
}
