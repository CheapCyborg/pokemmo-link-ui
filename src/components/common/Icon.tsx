import * as React from 'react';
import { cva } from 'class-variance-authority';
import type { VariantProps } from 'class-variance-authority';
import { cn } from '@/utils/cn';
import type { LucideIcon } from 'lucide-react';

const iconVariants = cva('', {
  variants: {
    size: {
      'xs': 'h-3 w-3',
      'sm': 'h-4 w-4',
      'md': 'h-5 w-5',
      'lg': 'h-6 w-6',
      'xl': 'h-8 w-8',
      '2xl': 'h-10 w-10',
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
    size: 'md',
    color: 'default',
  },
});

export type IconProps = {
  icon: LucideIcon | React.ElementType;
} & Omit<React.SVGProps<SVGSVGElement>, 'ref'> & VariantProps<typeof iconVariants>;

const Icon = ({ ref, className, size, color, icon: IconComponent, ...props }: IconProps & { ref?: React.RefObject<SVGSVGElement | null> }) => {
  return (
    <IconComponent
      ref={ref}
      className={cn(iconVariants({ size, color, className }))}
      {...props}
    />
  );
};
Icon.displayName = 'Icon';

export { Icon, iconVariants };
