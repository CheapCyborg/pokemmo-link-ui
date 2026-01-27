'use client';

import { Card, CardContent } from '@/components/ui/card';
import type { EnrichedPokemon } from '@/types/pokemon';
import { toTitleCase } from '@/utils/pokemon/enrichment';
import { HP_COLOR_CLASSES, TYPOGRAPHY_SCALE } from '@/utils/styles';

type PokemonQuickInfoProps = {
  pokemon: EnrichedPokemon;
};

export function PokemonQuickInfo({ pokemon }: PokemonQuickInfoProps) {
  const height = pokemon.species?.height
    ? (pokemon.species.height / 10).toFixed(1)
    : '—';
  const weight = pokemon.species?.weight
    ? (pokemon.species.weight / 10).toFixed(1)
    : '—';

  const eggGroups = pokemon.species?.eggGroups?.length
    ? pokemon.species.eggGroups.map(g => toTitleCase(g))
    : ['—'];

  const captureRate = pokemon.species?.captureRate ?? 0;
  const captureRatePercent = Math.round((captureRate / 255) * 100);

  let captureRateLabel = 'Unknown';
  if (captureRate > 0) {
    if (captureRate < 45) {
      captureRateLabel = 'Hard';
    } else if (captureRate < 150) {
      captureRateLabel = 'Medium';
    } else {
      captureRateLabel = 'Easy';
    }
  }

  return (
    <div className="px-6">
      <Card className="border-2 bg-white shadow-none dark:bg-slate-900/60">
        <CardContent className="grid grid-cols-2 gap-4 p-4">
          {/* Height */}
          <div>
            <div className={`mb-1 ${TYPOGRAPHY_SCALE['stat-label']} font-bold tracking-wide text-slate-500 uppercase dark:text-slate-400`}>
              Height
            </div>
            <div className="font-bold text-slate-900 dark:text-slate-100">
              {height}
              m
            </div>
          </div>

          {/* Weight */}
          <div>
            <div className={`mb-1 ${TYPOGRAPHY_SCALE['stat-label']} font-bold tracking-wide text-slate-500 uppercase dark:text-slate-400`}>
              Weight
            </div>
            <div className="font-bold text-slate-900 dark:text-slate-100">
              {weight}
              kg
            </div>
          </div>

          {/* Egg Groups */}
          <div>
            <div className={`mb-1 ${TYPOGRAPHY_SCALE['stat-label']} font-bold tracking-wide text-slate-500 uppercase dark:text-slate-400`}>
              Egg Groups
            </div>
            <div className="flex flex-wrap gap-1">
              {eggGroups.map(group => (
                <span
                  key={group}
                  className="rounded-md bg-slate-200 px-2 py-0.5 text-xs font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                >
                  {group}
                </span>
              ))}
            </div>
          </div>

          {/* Catch Rate */}
          <div>
            <div className={`mb-1 ${TYPOGRAPHY_SCALE['stat-label']} font-bold tracking-wide text-slate-500 uppercase dark:text-slate-400`}>
              Catch Rate
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                  <div
                    className={`h-full ${HP_COLOR_CLASSES.green} transition-all`}
                    style={{ width: `${captureRatePercent}%` }}
                  />
                </div>
              </div>
              <div className="text-xs font-medium text-slate-600 dark:text-slate-400">
                {captureRate}
                /255 ·
                {captureRateLabel}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
