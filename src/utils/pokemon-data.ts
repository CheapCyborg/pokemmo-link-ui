import type { DumpEnvelope, PokeApiAbility, PokeApiMove, PokeApiSpecies } from '@/types/api';
import type { ContainerType } from '@/utils/constants';
import { CONFIG } from '@/utils/constants';

async function fetchJson<T>(url: string, options?: RequestInit): Promise<T> {
  const res = await fetch(url, options);
  if (!res.ok) {
    throw new Error(`Failed to fetch ${url}: ${res.statusText}`);
  }
  return res.json();
}

export const PokemonData = {
  fetchState: (source: ContainerType, signal?: AbortSignal) =>
    fetchJson<DumpEnvelope>(`${CONFIG.api.endpoints.state}?source=${source}`, { signal }),

  getSpecies: (id: number | string) =>
    fetchJson<PokeApiSpecies>(`${CONFIG.api.endpoints.pokemon}/${id}`),

  getBatchSpecies: (ids: (number | string)[]) =>
    ids.length === 0
      ? Promise.resolve({})
      : fetchJson<Record<string, PokeApiSpecies>>(`${CONFIG.api.endpoints.pokemon}/batch`, {
          method: 'POST',
          body: JSON.stringify({ ids }),
        }),

  getMove: (id: number) =>
    fetchJson<PokeApiMove>(`${CONFIG.api.endpoints.move}/${id}`),

  getBatchMoves: (ids: number[]) =>
    ids.length === 0
      ? Promise.resolve({})
      : fetchJson<Record<number, PokeApiMove>>(`${CONFIG.api.endpoints.move}/batch`, {
          method: 'POST',
          body: JSON.stringify({ ids }),
        }),

  getAbility: (id: number) =>
    fetchJson<PokeApiAbility>(`${CONFIG.api.endpoints.ability}/${id}`),

  getBatchAbilities: (ids: number[]) =>
    ids.length === 0
      ? Promise.resolve({})
      : fetchJson<Record<number, PokeApiAbility>>(`${CONFIG.api.endpoints.ability}/batch`, {
          method: 'POST',
          body: JSON.stringify({ ids }),
        }),
};
