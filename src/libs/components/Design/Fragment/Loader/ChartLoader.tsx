import { Skeleton } from '@panel/ui';

import { Dispatch, SetStateAction, useEffect, useState } from 'react';

interface Props {
  count: number;
  width: number;
  refresh: number;
  minHeight: number;
  maxHeight: number;
  isLoading: boolean;
}

function randomizeHeights(
  setHeights: Dispatch<SetStateAction<number[]>>,
  count: number,
  min: number,
  max: number,
) {
  setHeights(
    Array.from(
      { length: count },
      () => Math.floor(Math.random() * (max - min)) + min,
    ),
  );
}

export function ChartLoader({
  count,
  minHeight,
  maxHeight,
  isLoading,
  width = 20,
  refresh = 1000,
}: Props) {
  const [heights, setHeights] = useState<number[]>([]);

  useEffect(() => {
    randomizeHeights(setHeights, count, minHeight, maxHeight);

    const intervalId = setInterval(() => {
      randomizeHeights(setHeights, count, minHeight, maxHeight);
    }, refresh);

    return () => clearInterval(intervalId);
  }, []);

  return (
    isLoading && (
      <div
        style={{
          height: maxHeight,
        }}
        className="mt-6 flex h-full flex-row items-end justify-center gap-1 px-6 pb-2"
      >
        {heights.map((height, index) => {
          return (
            <Skeleton
              key={index}
              style={{
                width: width,
                height: height,
              }}
              className="bg-border rounded rounded-b-none transition-all duration-500"
            />
          );
        })}
      </div>
    )
  );
}
