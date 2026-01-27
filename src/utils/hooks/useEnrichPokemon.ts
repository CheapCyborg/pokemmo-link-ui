'use client';

import type { PokeDumpMon } from '@/types/api';
import type { EnrichedPokemon } from '@/types/pokemon';
import type { PokeApiAbility, PokeApiMove, PokeApiSpecies } from '@/types/api';
import { useQuery } from '@tanstack/react-query';
import { useMemo } from 'react';
import { PokemonData } from '@/utils/pokemon-data';
import { CONFIG } from '@/utils/constants';
import { enrichPokemon, getPokeApiSlug } from '@/utils/pokemon/enrichment';

function extractIdFromPokeApiUrl(url: string): number | null {
  // Example: https://pokeapi.co/api/v2/ability/65/
  const parts = url.split('/').filter(Boolean);
  const last = parts[parts.length - 1];
  const n = last ? Number.parseInt(last, 10) : Number.NaN;
  return Number.isFinite(n) ? n : null;
}

/**
 * Hook return type for useEnrichPokemon
 */
export type UseEnrichPokemonReturn = {
  /** Enriched Pokemon data with PokeAPI details (sprites, stats, moves, abilities) */
  data: EnrichedPokemon[];
  /** True when initial data fetch is in progress (not refetching) */
  isPending: boolean;
  /** True if any query has encountered an error */
  isError: boolean;
  /** True when any query is actively fetching (includes refetches) */
  isFetching: boolean;
  /** First error encountered from any query, if any */
  error: Error | null;
};

/**
 * Enrich a list of Pokemon with PokeAPI data (sprites, stats, abilities, moves).
 * Use this for subsets of Pokemon (e.g., active PC box only).
 *
 * **Data Flow:**
 * 1. Validates Pokemon data structure (requires `identity.species_id`, `moves.moves`)
 * 2. Collects unique species slugs and move IDs from the dump
 * 3. Fetches species data individually (granular caching)
 * 4. Derives ability IDs from species results
 * 5. Fetches moves individually (granular caching)
 * 6. Fetches abilities individually (granular caching)
 * 7. Enriches each Pokemon with cached API data
 *
 * **TanStack Query States:**
 * - `isPending`: Initial load (not refetch) - use for skeleton/loading states
 * - `isFetching`: Any fetch activity - use for loading spinners during refetch
 * - `isError`: Error occurred - use for error boundaries/messages
 *
 * @param pokemonList - Raw Pokemon data from dump (validated against PokemonObjectSchema)
 * @param enabled - Whether to enable enrichment queries (default: true)
 * @param ownerId - Optional owner ID for ownership comparison
 * @returns Enriched Pokemon list with TanStack Query states
 *
 * @example
 * ```tsx
 * const partyQuery = usePokemonData("party");
 * const enrichment = useEnrichPokemon(partyQuery.data?.pokemon ?? [], partyQuery.isSuccess);
 *
 * if (enrichment.isPending) return <Skeleton />;
 * if (enrichment.isError) return <Error message={enrichment.error?.message} />;
 *
 * return <PokemonGrid pokemon={enrichment.data} />;
 * ```
 */
export function useEnrichPokemon(
  pokemonList: PokeDumpMon[],
  enabled = true,
  ownerId?: string,
): UseEnrichPokemonReturn {
  // Early return check - don't even compute slugs if disabled or empty list
  const shouldEnrich = enabled && pokemonList.length > 0;

  // Validate that pokemon have the required structure
  const hasValidStructure = useMemo(() => {
    if (!shouldEnrich) {
      return false;
    }

    // Check if at least one pokemon has the expected structure
    return pokemonList.some(p =>
      p.identity?.species_id !== undefined
      && p.moves?.moves !== undefined,
    );
  }, [pokemonList, shouldEnrich]);

  // If data structure is invalid, disable enrichment
  const canEnrich = shouldEnrich && hasValidStructure;

  // 1) Collect unique species slugs + move IDs (these are available from the dump)
  const { neededSlugs, neededMoveIds } = useMemo((): { neededSlugs: string[]; neededMoveIds: number[] } => {
    if (!canEnrich) {
      return { neededSlugs: [], neededMoveIds: [] };
    }

    const slugs = new Set<string>();
    const moveIds = new Set<number>();

    for (const p of pokemonList) {
      slugs.add(getPokeApiSlug(p));

      const rawMoves = p.moves?.moves ?? [];
      for (const m of rawMoves) {
        const id = m.move_id;
        if (typeof id === 'number') {
          moveIds.add(id);
        }
      }
    }

    return {
      neededSlugs: Array.from(slugs),
      neededMoveIds: Array.from(moveIds),
    };
  }, [pokemonList, canEnrich]);

  // 2) Fetch species (BATCH)
  const speciesQuery = useQuery({
    queryKey: ['pokemon', 'species', 'batch', { slugs: neededSlugs.sort() }],
    queryFn: () => PokemonData.getBatchSpecies(neededSlugs),
    staleTime: CONFIG.query.staleTime.static,
    gcTime: CONFIG.query.gcTime,
    enabled: canEnrich && neededSlugs.length > 0,
  });

  const speciesMap: Record<string, PokeApiSpecies> = speciesQuery.data ?? {};

  // 3) Derive ability IDs from species results
  const neededAbilityIds = useMemo((): number[] => {
    if (!enabled) {
      return [];
    }

    const ids = new Set<number>();

    for (const slug of neededSlugs) {
      const species = speciesMap[slug];
      if (!species) {
        continue;
      }

      for (const a of species.abilities) {
        const id = extractIdFromPokeApiUrl(a.ability.url);
        if (id != null) {
          ids.add(id);
        }
      }
    }

    return Array.from(ids);
  }, [enabled, speciesMap, neededSlugs]);

  // 4) Fetch moves (BATCH)
  const movesQuery = useQuery({
    queryKey: ['pokemon', 'moves', 'batch', { ids: neededMoveIds.sort((a, b) => a - b) }],
    queryFn: () => PokemonData.getBatchMoves(neededMoveIds),
    staleTime: CONFIG.query.staleTime.static,
    gcTime: CONFIG.query.gcTime,
    enabled: canEnrich && neededMoveIds.length > 0,
  });

  const moveMap: Record<number, PokeApiMove> = movesQuery.data ?? {};

  // 5) Fetch abilities (BATCH)
  const abilitiesQuery = useQuery({
    queryKey: ['pokemon', 'abilities', 'batch', { ids: neededAbilityIds.sort((a, b) => a - b) }],
    queryFn: () => PokemonData.getBatchAbilities(neededAbilityIds),
    staleTime: CONFIG.query.staleTime.static,
    gcTime: CONFIG.query.gcTime,
    enabled: canEnrich && neededAbilityIds.length > 0,
  });

  const abilityMap: Record<number, PokeApiAbility> = abilitiesQuery.data ?? {};

  // 6) Build enriched data
  const enriched = useMemo((): EnrichedPokemon[] => {
    if (!canEnrich) {
      return [];
    }

    return pokemonList.map((pokemon) => {
      const slug = getPokeApiSlug(pokemon);
      const apiData = speciesMap[slug];
      // Pass move cache and ability cache directly
      return enrichPokemon(pokemon, apiData, moveMap, abilityMap, ownerId);
    });
  }, [pokemonList, speciesMap, moveMap, abilityMap, canEnrich, ownerId]);

  // 7) Combined states
  const isPending = canEnrich && (
    speciesQuery.isPending
    || movesQuery.isPending
    || (abilitiesQuery.isPending && abilitiesQuery.fetchStatus !== 'idle')
  );

  const isError = speciesQuery.isError || movesQuery.isError || abilitiesQuery.isError;
  const isFetching = speciesQuery.isFetching || movesQuery.isFetching || abilitiesQuery.isFetching;
  const error = speciesQuery.error || movesQuery.error || abilitiesQuery.error || null;

  return {
    data: enriched,
    isPending,
    isError,
    isFetching,
    error,
  };
}
