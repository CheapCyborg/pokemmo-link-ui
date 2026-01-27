'use client';

import type { ContainerType } from '@/utils/constants';
import type { DumpEnvelope } from '@/types/api';
import { useQuery } from '@tanstack/react-query';
import { PokemonData } from '@/utils/pokemon-data';
import { CONFIG } from '@/utils/constants';

export function usePokemonData(source: ContainerType) {
  return useQuery<DumpEnvelope, Error>({
    queryKey: ['pokemon', source],
    queryFn: ({ signal }) => PokemonData.fetchState(source, signal),
    staleTime: CONFIG.query.staleTime.live,
    refetchInterval: CONFIG.polling.enabled ? CONFIG.polling.interval : false,
  });
}
