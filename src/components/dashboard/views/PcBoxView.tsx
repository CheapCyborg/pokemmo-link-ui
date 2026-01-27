'use client';

import { PokemonModalContainer } from '@/components/pokemon/PokemonModalContainer';
import PokemonCard from '@/components/pokemon/PokemonCard';
import type { BoxId } from '@/types/pokemon';
import { Spinner } from '@/components/common/Spinner';
import { usePokemonData } from '@/utils/hooks/usePokemonData';
import { useEnrichPokemon } from '@/utils/hooks/useEnrichPokemon';
import { usePokemonModal } from '@/utils/hooks/usePokemonModal';
import { getBoxDisplayName, getSortedBoxIds, groupPokemonByBox } from '@/utils/pokemon/storage';
import { Box, CreditCard, Grid3x3, LayoutGrid } from 'lucide-react';
import { VirtuosoGrid } from 'react-virtuoso';
import { PC_BOX_IDS } from '@/utils/constants';
import { useMemo, useState } from 'react';

export function PcBoxView() {
  const { data: rawData, isLoading: isRawLoading, refetch, error } = usePokemonData('pc_boxes');
  const [activeBoxId, setActiveBoxId] = useState<BoxId>(PC_BOX_IDS.STANDARD(1) as BoxId);
  const { state: modalState, actions: modalActions } = usePokemonModal();
  const [viewMode, setViewMode] = useState<'normal' | 'compact' | 'dense'>('normal');

  // Group raw pokemon by box
  const { boxMap, availableBoxes } = useMemo(() => {
    if (!rawData?.pokemon) {
      return { boxMap: new Map<BoxId, any[]>(), availableBoxes: [] as BoxId[] };
    }
    const map = groupPokemonByBox(rawData.pokemon);
    const boxes = getSortedBoxIds(map);
    return { boxMap: map, availableBoxes: boxes };
  }, [rawData]);

  // Set initial box if needed
  if (availableBoxes.length > 0 && !availableBoxes.includes(activeBoxId)) {
    setActiveBoxId(availableBoxes[0]!);
  }

  // Get raw pokemon for active box
  const activeRawPokemon = useMemo(() => {
    return boxMap.get(activeBoxId) || [];
  }, [boxMap, activeBoxId]);

  // Enrich ONLY the active box
  const { data: pokemon, isPending: isEnriching } = useEnrichPokemon(activeRawPokemon);
  const isLoading = isRawLoading || isEnriching;
  const isEmpty = !isLoading && (!pokemon || pokemon.length === 0) && availableBoxes.length === 0;

  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="flex h-[600px] items-center justify-center">
          <Spinner className="h-12 w-12 text-indigo-600 dark:text-indigo-400" />
        </div>
      );
    }

    if (error) {
      return (
        <div className="flex h-[600px] items-center justify-center text-red-500">
          Error:
          {' '}
          {error.message}
        </div>
      );
    }

    if (isEmpty) {
      return (
        <div className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-200 bg-white py-20 dark:border-slate-700 dark:bg-slate-900">
          <div className="mb-4 rounded-full bg-slate-50 p-4 dark:bg-slate-800">
            <Box size={32} className="text-slate-300 dark:text-slate-600" />
          </div>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">PC Data Unavailable</p>
        </div>
      );
    }

    return (
      <div className="flex min-h-[60vh] flex-col gap-4">
        {/* Grid */}
        <div className="">
          <VirtuosoGrid
            key={`${activeBoxId}-${viewMode}`}
            useWindowScroll
            data={pokemon}
            totalCount={pokemon?.length || 0}
            overscan={500}
            listClassName={
              viewMode === 'compact'
                ? 'grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-2'
                : viewMode === 'dense'
                  ? 'grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3'
                  : 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4'
            }
            itemContent={(index, p) => (
              <PokemonCard.Root
                key={p.instance?.uuid || index}
                pokemon={p}
                onClick={() => modalActions.open(p)}
                className={viewMode === 'dense' ? 'h-auto' : undefined}
              >
                {viewMode === 'dense'
                  ? (
                      <PokemonCard.Dense />
                    )
                  : (
                      <>
                        <PokemonCard.Header
                          context="pc"
                          className={viewMode === 'compact' ? 'gap-2 p-1.5' : undefined}
                        />
                        <PokemonCard.Body
                          className={viewMode === 'compact' ? 'px-1.5 pb-1.5' : undefined}
                        />
                        <PokemonCard.Footer
                          className={viewMode === 'compact' ? 'px-1.5 py-1' : undefined}
                        />
                      </>
                    )}
              </PokemonCard.Root>
            )}
          />
        </div>
      </div>
    );
  };

  return (
    <>
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100">
          PC Boxes
        </h2>
        <button
          type="button"
          onClick={() => refetch()}
          className="text-sm text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300"
        >
          Refresh
        </button>

      </div>
      {/* Box Selector */}
      <div className="flex items-start gap-2 pb-5">
        <div className="flex flex-1 items-center gap-2 overflow-x-auto pb-2">
          {availableBoxes.length > 0 && (
            availableBoxes.map((boxId) => {
              const displayName = getBoxDisplayName(boxId);
              const isActive = activeBoxId === boxId;
              const activeClass = 'bg-indigo-600 text-white shadow-sm';
              const inactiveClass = 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400 dark:hover:bg-slate-700';

              return (
                <button
                  type="button"
                  key={boxId}
                  onClick={() => setActiveBoxId(boxId)}
                  className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-bold whitespace-nowrap transition-colors ${isActive ? activeClass : inactiveClass}`}
                >
                  {displayName}
                </button>
              );
            })
          )}
        </div>

        {/* View Controls */}
        <div className="flex h-full flex-none items-center gap-1 pb-2">
          <button
            type="button"
            onClick={() => setViewMode('normal')}
            className={`rounded-md p-1 transition-colors ${
              viewMode === 'normal'
                ? 'bg-white text-indigo-600 shadow-sm dark:bg-slate-700 dark:text-indigo-400'
                : 'text-slate-400 hover:text-slate-600 dark:text-slate-500 dark:hover:text-slate-300'
            }`}
            title="Normal View"
          >
            <LayoutGrid size={16} />
          </button>
          <button
            type="button"
            onClick={() => setViewMode('dense')}
            className={`rounded-md p-1 transition-colors ${
              viewMode === 'dense'
                ? 'bg-white text-indigo-600 shadow-sm dark:bg-slate-700 dark:text-indigo-400'
                : 'text-slate-400 hover:text-slate-600 dark:text-slate-500 dark:hover:text-slate-300'
            }`}
            title="Dense View"
          >
            <CreditCard size={16} />
          </button>
          <button
            type="button"
            onClick={() => setViewMode('compact')}
            className={`rounded-md p-1 transition-colors ${
              viewMode === 'compact'
                ? 'bg-white text-indigo-600 shadow-sm dark:bg-slate-700 dark:text-indigo-400'
                : 'text-slate-400 hover:text-slate-600 dark:text-slate-500 dark:hover:text-slate-300'
            }`}
            title="Compact View"
          >
            <Grid3x3 size={16} />
          </button>
        </div>
      </div>

      {renderContent()}

      <PokemonModalContainer
        open={modalState.isOpen}
        onOpenChange={val => !val && modalActions.close()}
        pokemon={modalState.selectedPokemon}
      />
    </>
  );
}
