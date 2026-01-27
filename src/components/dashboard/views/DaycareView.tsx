'use client';

import { EmptyState } from '@/components/common/EmptyState';
import { ErrorState } from '@/components/common/ErrorState';
import { CardSkeletonList } from '@/components/pokemon/PokemonCard/Skeleton';
import { PokemonModalContainer } from '@/components/pokemon/PokemonModalContainer';
import PokemonCard from '@/components/pokemon/PokemonCard';
import { usePokemonData } from '@/utils/hooks/usePokemonData';
import { useEnrichPokemon } from '@/utils/hooks/useEnrichPokemon';
import { usePokemonModal } from '@/utils/hooks/usePokemonModal';
import { useMemo, useState } from 'react';

export function DaycareView() {
  const { data: rawData, isLoading: isRawLoading, refetch, error } = usePokemonData('daycare');
  const { data: pokemon, isPending: isEnriching } = useEnrichPokemon(rawData?.pokemon ?? []);
  const modal = usePokemonModal();
  const [region, setRegion] = useState<string>('all');

  const regionMap: Record<string, number> = useMemo(() => ({
    kanto: 0,
    hoenn: 1,
    sinnoh: 2,
    unova: 3,
  }), []);

  const displayedPokemon = useMemo(() => {
    if (region === 'all') {
      return pokemon;
    }
    const regionId = regionMap[region];
    if (regionId === undefined) {
      return pokemon;
    }
    return pokemon.filter(p => p.instance?.region_id === regionId);
  }, [pokemon, region, regionMap]);

  const isLoading = isRawLoading || isEnriching;
  const isEmpty = displayedPokemon.length === 0 && !isLoading;

  const renderContent = () => {
    if (isLoading) {
      return <CardSkeletonList count={4} />;
    }

    if (error) {
      return <ErrorState message={error.message} retry={() => refetch()} />;
    }

    if (isEmpty) {
      return <EmptyState title="No Pokemon in daycare" />;
    }

    return (
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {displayedPokemon.map((p, i) => (
          <PokemonCard.Root
            key={p.instance?.uuid ?? `daycare-${i}`}
            pokemon={p}
            onClick={() => modal.actions.open(p)}
          >
            <PokemonCard.Header context="daycare" />
            <PokemonCard.Body />
            <PokemonCard.Footer />
          </PokemonCard.Root>
        ))}
      </div>
    );
  };

  return (
    <>
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100">
          Daycare
        </h2>
        <div className="flex items-center gap-2">
          <select
            value={region}
            onChange={e => setRegion(e.target.value)}
            className="rounded-lg border border-slate-200 bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-700 shadow-sm transition outline-none focus:ring-2 focus:ring-indigo-500 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200"
          >
            <option value="all">All Regions</option>
            <option value="kanto">Kanto</option>
            <option value="hoenn">Hoenn</option>
            <option value="sinnoh">Sinnoh</option>
            <option value="unova">Unova</option>
          </select>
          <button
            type="button"
            onClick={() => refetch()}
            className="text-sm text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300"
          >
            Refresh
          </button>
        </div>
      </div>

      {renderContent()}

      <PokemonModalContainer
        open={modal.state.isOpen}
        onOpenChange={val => !val && modal.actions.close()}
        pokemon={modal.state.selectedPokemon}
      />
    </>
  );
}
