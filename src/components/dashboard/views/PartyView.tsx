'use client';

import { EmptyState } from '@/components/common/EmptyState';
import { ErrorState } from '@/components/common/ErrorState';
import { CardSkeletonList } from '@/components/pokemon/PokemonCard/Skeleton';
import { PokemonModalContainer } from '@/components/pokemon/PokemonModalContainer';
import PokemonCard from '@/components/pokemon/PokemonCard';
import { usePokemonData } from '@/utils/hooks/usePokemonData';
import { useEnrichPokemon } from '@/utils/hooks/useEnrichPokemon';
import { usePokemonModal } from '@/utils/hooks/usePokemonModal';

export function PartyView() {
  const { data: rawData, isLoading: isRawLoading, refetch, error } = usePokemonData('party');
  const { data: pokemon, isPending: isEnriching } = useEnrichPokemon(rawData?.pokemon ?? []);
  const modal = usePokemonModal();

  const isLoading = isRawLoading || isEnriching;
  const isEmpty = pokemon.length === 0 && !isLoading;

  const renderContent = () => {
    if (isLoading) {
      return <CardSkeletonList count={6} />;
    }

    if (error) {
      return <ErrorState message={error.message} retry={() => refetch()} />;
    }

    if (isEmpty) {
      return <EmptyState title="No Pokemon in party" />;
    }

    return (
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {pokemon.map((p, i) => (
          <PokemonCard.Root
            key={p.instance?.uuid ?? `party-${i}`}
            pokemon={p}
            onClick={() => modal.actions.open(p)}
          >
            <PokemonCard.Header
              context="party"
            />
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
          Party (
          {pokemon.length}
          /6)
        </h2>
        <button
          type="button"
          onClick={() => refetch()}
          className="text-sm text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300"
        >
          Refresh
        </button>
      </div>

      {renderContent()}

      <PokemonModalContainer
        pokemon={modal.state.selectedPokemon}
        open={modal.state.isOpen}
        onOpenChange={val => !val && modal.actions.close()}
      />
    </>
  );
}
