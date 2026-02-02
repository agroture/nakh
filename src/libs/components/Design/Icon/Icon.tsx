import { cn } from '@panel/utils';
import { type IconProps } from '@phosphor-icons/react';

import { cva, VariantProps } from 'class-variance-authority';

import { Icons } from './IconRegistery';
import { IconComponent, IconName, IconWeight } from './generic';

const iconVariants = cva('', {
  variants: {
    size: {
      sm: 'size-4',
      md: 'size-6',
      lg: 'size-8',
    },
    color: {
      default: 'text-primary dark:text-slate-400',
      muted: 'text-muted',
      primary: 'text-primary dark:text-slate-400',
      secondary: 'text-card',
      dark: 'text-primary',
      danger: 'text-destructive',
      warning: 'text-warning',
      current: 'text-current',
    },
  },
  defaultVariants: {
    size: 'md',
    color: 'default',
  },
});

interface CustomIconProps
  extends
    Omit<IconProps, 'weight' | 'size' | 'color'>,
    VariantProps<typeof iconVariants> {
  name: IconName;
  weight?: IconWeight;
  className?: string;
}

export function Icon({
  name,
  size = 'md',
  color = 'default',
  weight = 'regular',
  className,
  ...props
}: CustomIconProps) {
  const IconEntry = Icons[name];

  // If it's a weighted icon set, pick the right weight
  const IconComponent =
    typeof IconEntry === 'object'
      ? (IconEntry as Partial<Record<IconWeight, IconComponent>>)[weight]
      : IconEntry;

  if (!IconComponent) {
    console.warn(`Icon "${name}" not found`);
    return null;
  }

  return (
    <IconComponent
      className={cn(iconVariants({ size, color }), className)}
      {...props}
    />
  );
}
