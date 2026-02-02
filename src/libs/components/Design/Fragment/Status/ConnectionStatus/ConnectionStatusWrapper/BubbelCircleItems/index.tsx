import BubbleCircle from './BubbleCricle';

interface Props {
  statusColor: string;
  isError: boolean;
}

const bubbleItems = [
  {
    opacity: 0.6,
    duration: 1.5,
    className: 'left-32 size-[25rem] xs:z-10',
  },
  {
    opacity: 0.2,
    duration: 3,
    className: 'left-16 z-20',
  },
  {
    opacity: 0.7,
    duration: 2.5,
    className: '-left-28',
  },
  {
    opacity: 0.5,
    duration: 2,
    className: '',
  },
];

export function BubbleCircleItems({ statusColor, isError }: Props) {
  return bubbleItems.map(({ className, duration, opacity }, index) => {
    return (
      <BubbleCircle
        key={index}
        isError={isError}
        duration={duration}
        className={className}
        colors={{
          opacity,
          mainColor: statusColor,
          errorColor: 'var(--color-destructive)',
        }}
      />
    );
  });
}
