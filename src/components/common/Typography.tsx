import * as React from 'react';
import { cva } from 'class-variance-authority';
import type { VariantProps } from 'class-variance-authority';
import { cn } from '@/utils/cn';

const typographyVariants = cva('text-foreground', {
  variants: {
    variant: {
      h1: 'scroll-m-20 text-4xl font-extrabold tracking-tight lg:text-5xl',
      h2: 'scroll-m-20 border-b pb-2 text-3xl font-semibold tracking-tight first:mt-0',
      h3: 'scroll-m-20 text-2xl font-semibold tracking-tight',
      h4: 'scroll-m-20 text-xl font-semibold tracking-tight',
      p: 'leading-7 [&:not(:first-child)]:mt-6',
      blockquote: 'mt-6 border-l-2 pl-6 italic',
      lead: 'text-xl text-muted-foreground',
      large: 'text-lg font-semibold',
      small: 'text-sm leading-none font-medium',
      tiny: 'text-[10px] leading-none font-medium',
      muted: 'text-sm text-muted-foreground',
      label: 'text-sm leading-none font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70',
    },
    color: {
      default: 'text-foreground',
      muted: 'text-muted-foreground',
      primary: 'text-primary',
      secondary: 'text-secondary',
      accent: 'text-accent-foreground',
      destructive: 'text-destructive',
      success: 'text-green-600 dark:text-green-400',
      warning: 'text-yellow-600 dark:text-yellow-400',
      error: 'text-red-600 dark:text-red-400',
    },
  },
  defaultVariants: {
    variant: 'p',
    color: 'default',
  },
});

export type TypographyProps = {
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span' | 'div' | 'label';
} & React.HTMLAttributes<HTMLElement> & VariantProps<typeof typographyVariants>;

const Typography = ({ ref, className, variant, color, as, ...props }: TypographyProps & { ref?: React.RefObject<HTMLElement | null> }) => {
  const Comp = as || (variant?.startsWith('h') ? (variant as any) : 'p');
  return (
    <Comp
      className={cn(typographyVariants({ variant, color, className }))}
      ref={ref as any}
      {...props}
    />
  );
};
Typography.displayName = 'Typography';

export { Typography, typographyVariants };
