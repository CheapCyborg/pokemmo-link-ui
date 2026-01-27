import type { EnrichedPokemon } from '@/types/pokemon';
import { StatusBadge } from '@/components/pokemon/GameBadge';
import { cn } from '@/utils/Helpers';

export type PokemonStatusProps = {
  pokemon: EnrichedPokemon;
  size?: 'sm' | 'md';
  className?: string;
};

/**
 * PokemonStatus displays status condition indicator (burn, poison, etc.)
 *
 * Features:
 * - Uses Badge component with status variant
 * - Only shows when Pokemon has non-healthy status
 * - Color-coded by condition type
 *
 * @example
 * <PokemonStatus pokemon={p} size="sm" />
 */
export function PokemonStatus({ pokemon, size = 'sm', className }: PokemonStatusProps) {
  const status = pokemon.instance?.status;

  // Don't show anything for healthy Pokemon
  if (!status || status === 'healthy') {
    return null;
  }

  return (
    <StatusBadge
      status={status}
      size={size}
      className={cn('uppercase', className)}
    />
  );
}
