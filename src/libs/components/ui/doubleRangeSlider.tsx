'use client';

import { cn } from '@panel/utils';
import * as SliderPrimitive from '@radix-ui/react-slider';

import React, { useState } from 'react';

interface SliderProps {
  className?: string;
  min: number;
  max: number;
  minStepsBetweenThumbs: number;
  step: number;
  formatLabel?: (value: number) => string;
  value?: number[] | readonly number[];
  onValueChange?: (values: number[]) => void;
}

const DoubleRangeSlider = React.forwardRef(
  (
    {
      min,
      max,
      step,
      value,
      className,
      formatLabel,
      onValueChange,
      ...props
    }: SliderProps,
    ref,
  ) => {
    const initialValue = Array.isArray(value) ? value : [min, max];
    const [localValues, setLocalValues] = useState(initialValue);

    const handleValueChange = (newValues: number[]) => {
      setLocalValues(newValues);
      if (onValueChange) {
        onValueChange(newValues);
      }
    };

    return (
      <SliderPrimitive.Root
        ref={ref as React.RefObject<HTMLDivElement>}
        min={min}
        max={max}
        step={step}
        value={localValues}
        onValueChange={handleValueChange}
        className={cn(
          'relative mb-6 flex w-full touch-none items-center select-none',
          className,
        )}
        {...props}
      >
        <SliderPrimitive.Track className="border-primary/50 bg-brand-100 relative h-2.5 w-full grow overflow-hidden rounded-full border">
          <SliderPrimitive.Range className="bg-brand-500 absolute h-full" />
        </SliderPrimitive.Track>
        {localValues.map((value, index) => (
          <SliderPrimitive.Thumb
            key={index}
            className="border-primary/50 bg-background focus-visible:ring-ring relative flex size-5 flex-col items-center rounded-full border shadow-sm transition-colors focus-visible:ring-1 focus-visible:outline-hidden disabled:pointer-events-none disabled:opacity-50"
          >
            <div className="absolute top-5 text-center">
              <span className="font-mono text-sm">
                {formatLabel ? formatLabel(value) : value}
              </span>
            </div>
          </SliderPrimitive.Thumb>
        ))}
      </SliderPrimitive.Root>
    );
  },
);

DoubleRangeSlider.displayName = SliderPrimitive.Root.displayName;

export { DoubleRangeSlider };
