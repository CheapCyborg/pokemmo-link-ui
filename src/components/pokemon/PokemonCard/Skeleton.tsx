import { Card } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Group, Stack } from '@/components/common/Layout';
import { cn } from '@/utils/Helpers';

export type PokemonCardSkeletonProps = {
  className?: string;
};

/**
 * PokemonCard.Skeleton displays loading state matching compound structure.
 *
 * Features:
 * - Matches Header/Body/Footer layout
 * - Uses base Skeleton components
 * - Same styling as actual card
 *
 * @example
 * <PokemonCard.Skeleton />
 */
export function PokemonCardSkeleton({ className }: PokemonCardSkeletonProps) {
  return (
    <Card className={cn('bg-white dark:bg-slate-900 overflow-hidden transition-all duration-300 border-gray-200 dark:border-slate-700', className)}>
      {/* Header */}
      <Group
        gap={3}
        align="center"
        className="border-b border-border bg-linear-to-br from-muted/50 to-muted p-3"
      >
        <Skeleton className="h-16 w-16 rounded-full" />
        <Stack gap={2} className="grow">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-3 w-32" />
          <Group gap={1}>
            <Skeleton className="h-4 w-16 rounded-full" />
            <Skeleton className="h-4 w-16 rounded-full" />
          </Group>
        </Stack>
      </Group>

      {/* Body */}
      <Stack gap={2} className="p-3">
        <Skeleton className="h-3 w-full" />
        <Skeleton className="h-3 w-full" />
        <Skeleton className="h-3 w-3/4" />
      </Stack>

      {/* Footer */}
      <div className="border-t border-border bg-muted/30 px-3 py-2">
        <Skeleton className="h-2 w-32" />
      </div>
    </Card>
  );
}

export function CardSkeletonList({ count = 6 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
      {Array.from({ length: count }).map((_, i) => (
        <PokemonCardSkeleton key={i} />
      ))}
    </div>
  );
}
