import * as React from 'react';
import { Progress } from '@/components/ui/progress';
import { statBarVariants } from '@/utils/styles';
import { cn } from '@/utils/cn';
import type { VariantProps } from 'class-variance-authority';

export type StatBarProps = {
  showValue?: boolean;
  maxValue?: number;
} & React.ComponentProps<typeof Progress> & VariantProps<typeof statBarVariants>;

export function StatBar({
  className,
  stat,
  value,
  maxValue = 255, // Default max IV/EV or base stat
  // eslint-disable-next-line unused-imports/no-unused-vars
  showValue = false,
  ...props
}: StatBarProps) {
  // Calculate percentage if needed, but Progress takes 0-100
  // If value is raw stat (e.g. 150), we might want to normalize it.
  // But usually Progress expects 0-100.
  // I'll assume 'value' passed here is already 0-100 OR I should normalize it.
  // Given it's a "StatBar", it likely receives the raw stat.
  // Let's normalize it against maxValue.

  const percentage = React.useMemo(() => {
    if (value === undefined || value === null) {
      return 0;
    }
    return Math.min(100, Math.max(0, (value / maxValue) * 100));
  }, [value, maxValue]);

  // Extract the color class from variants
  // statBarVariants returns e.g. "bg-stat-hp"
  // We need to apply this to the inner indicator of Progress.
  // We use the [&>div] selector to target the child.
  const colorClass = statBarVariants({ stat });

  // We need to strip 'bg-' and prepend '[&>div]:bg-' or just use the class as is if we can target it.
  // Actually, statBarVariants returns "bg-stat-hp".
  // So we want `[&>div]:bg-stat-hp`.
  // But `bg-stat-hp` is a class.
  // We can construct it: `[&>div]:${colorClass}` might not work if colorClass has multiple classes.
  // But here it's simple.

  // Alternative: Pass a custom class to Progress that overrides the child.
  // The Progress component I created has `bg-primary` on the child.
  // `[&>div]:bg-stat-hp` should override it due to specificity or order.

  return (
    <Progress
      value={percentage}
      className={cn(
        'h-2 bg-secondary/50',
        // Apply color to the indicator (first child div)
        `[&>div]:${colorClass}`,
        className,
      )}
      {...props}
    />
  );
}
