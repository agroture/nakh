import { cn } from '@panel/utils';
import { Slot } from '@radix-ui/react-slot';

import { cva, VariantProps } from 'class-variance-authority';
import * as React from 'react';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-1 whitespace-nowrap rounded-xl text-sm font-semibold border transition-colors focus-visible:outline-hidden focus-visible:ring-transparent disabled:opacity-50 disabled:pointer-events-none disabled:cursor-wait [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 cursor-pointer',

  {
    variants: {
      variant: {
        default:
          'border bg-background text-primary dark:border-slate-600 dark:bg-slate-500 dark:text-slate-50',
        destructive: 'border-destructive text-destructive bg-destructive/5',
        outline: 'border border-input bg-transparent dark:border-slate-600',
        secondary: 'border-none bg-brand-600 text-secondary-foreground',
        ghost: 'border-none',
        link: 'border-none text-primary underline-offset-4',
      },
      size: {
        default: 'h-10 px-4 py-3',
        sm: 'h-9 rounded-xl p-2',
        lg: 'h-11 px-8',
        icon: 'h-10 w-10',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
);

export interface ButtonProps
  extends
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button';
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  },
);
Button.displayName = 'Button';

export { Button, buttonVariants };
