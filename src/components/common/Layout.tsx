import * as React from 'react';
import { cva } from 'class-variance-authority';
import type { VariantProps } from 'class-variance-authority';
import { cn } from '@/utils/cn';

const stackVariants = cva('flex flex-col', {
  variants: {
    gap: {
      0: 'gap-0',
      1: 'gap-1',
      2: 'gap-2',
      3: 'gap-3',
      4: 'gap-4',
      5: 'gap-5',
      6: 'gap-6',
      8: 'gap-8',
      10: 'gap-10',
    },
    align: {
      start: 'items-start',
      center: 'items-center',
      end: 'items-end',
      stretch: 'items-stretch',
      baseline: 'items-baseline',
    },
    justify: {
      start: 'justify-start',
      center: 'justify-center',
      end: 'justify-end',
      between: 'justify-between',
      around: 'justify-around',
    },
  },
  defaultVariants: {
    gap: 2,
    align: 'stretch',
    justify: 'start',
  },
});

export type StackProps = {
  asChild?: boolean;
} & React.HTMLAttributes<HTMLDivElement> & VariantProps<typeof stackVariants>;

const Stack = ({ ref, className, gap, align, justify, ...props }: StackProps & { ref?: React.RefObject<HTMLDivElement | null> }) => {
  return (
    <div
      ref={ref}
      className={cn(stackVariants({ gap, align, justify, className }))}
      {...props}
    />
  );
};
Stack.displayName = 'Stack';

const groupVariants = cva('flex flex-row', {
  variants: {
    gap: {
      0: 'gap-0',
      1: 'gap-1',
      2: 'gap-2',
      3: 'gap-3',
      4: 'gap-4',
      5: 'gap-5',
      6: 'gap-6',
      8: 'gap-8',
      10: 'gap-10',
    },
    align: {
      start: 'items-start',
      center: 'items-center',
      end: 'items-end',
      stretch: 'items-stretch',
      baseline: 'items-baseline',
    },
    justify: {
      start: 'justify-start',
      center: 'justify-center',
      end: 'justify-end',
      between: 'justify-between',
      around: 'justify-around',
    },
    wrap: {
      nowrap: 'flex-nowrap',
      wrap: 'flex-wrap',
      reverse: 'flex-wrap-reverse',
    },
  },
  defaultVariants: {
    gap: 2,
    align: 'center',
    justify: 'start',
    wrap: 'nowrap',
  },
});

export type GroupProps = {
  asChild?: boolean;
} & React.HTMLAttributes<HTMLDivElement> & VariantProps<typeof groupVariants>;

const Group = ({ ref, className, gap, align, justify, wrap, ...props }: GroupProps & { ref?: React.RefObject<HTMLDivElement | null> }) => {
  return (
    <div
      ref={ref}
      className={cn(groupVariants({ gap, align, justify, wrap, className }))}
      {...props}
    />
  );
};
Group.displayName = 'Group';

export { Group, groupVariants, Stack, stackVariants };
