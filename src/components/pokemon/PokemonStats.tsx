'use client';
import type { EnrichedPokemon } from '@/types/pokemon';
import { StatRow } from '@/components/pokemon/StatRow';
import { NATURE_MULTIPLIERS, STAT_LABELS, STAT_NAMES } from '@/utils/constants';
import { statBarVariants } from '@/utils/styles';
import { Card, CardContent } from '@/components/ui/card';
import { Group, Stack } from '@/components/common/Layout';

import { Typography } from '@/components/common/Typography';

export const PokemonStats = ({ pokemon }: { pokemon: EnrichedPokemon }) => {
  if (!pokemon.species) {
    return <div className="p-3 text-center text-muted-foreground">Loading species data...</div>;
  }

  const { instance } = pokemon;
  const baseStats = pokemon.species.baseStats;

  // If no instance, we only show base stats
  if (!instance) {
    // Max base stat is usually 255 (Blissey HP), but 200 is a good visual baseline for base stats
    const maxBaseStat = Math.max(...Object.values(baseStats), 150);

    return (
      <Card>
        <CardContent className="p-3">
          <Group className="mb-2 text-muted-foreground uppercase">
            <Typography variant="tiny" className="w-8 font-bold tracking-wider">Stat</Typography>
            <Typography variant="tiny" className="w-8 text-center font-bold tracking-wider">Base</Typography>
            <div className="grow"></div>
          </Group>
          <Stack gap={2}>
            {STAT_NAMES.map((key) => {
              return (
                <StatRow
                  key={key}
                  label={STAT_LABELS[key]}
                  stat={baseStats[key]} // In "Base Mode", we pass base as the main stat for the bar
                  base={baseStats[key]}
                  maxStat={maxBaseStat}
                  color={statBarVariants({ stat: key })}
                />
              );
            })}
          </Stack>
        </CardContent>
      </Card>
    );
  }

  const ivs = instance.stats.ivs;
  const evs = instance.stats.evs;
  const nature = instance.nature;
  const stats = instance.stats.total;

  // Use a fixed maximum (e.g., 400) to allow comparison between Pokemon,
  // but expand if this Pokemon has a stat exceeding that (e.g. Blissey HP)
  const maxStat = Math.max(...Object.values(stats), 400);
  const natureMods = nature ? (NATURE_MULTIPLIERS[nature] || {}) : {};

  return (
    <Card>
      <CardContent className="p-3">
        <Group className="mb-2 text-muted-foreground uppercase">
          <Typography variant="tiny" className="w-8 font-bold tracking-wider">Stat</Typography>
          <Typography variant="tiny" className="w-8 text-center font-bold tracking-wider">Base</Typography>
          <div className="grow"></div>
          <Typography variant="tiny" className="w-10 text-right font-bold tracking-wider">Value</Typography>
          <Typography variant="tiny" className="w-6 text-right font-bold tracking-wider">IV</Typography>
          <Typography variant="tiny" className="w-8 text-right font-bold tracking-wider">EV</Typography>
        </Group>
        <Stack gap={2}>
          {STAT_NAMES.map(key => (
            <StatRow
              key={key}
              label={STAT_LABELS[key]}
              stat={stats[key]}
              base={baseStats[key]}
              iv={ivs?.[key]}
              ev={evs?.[key]}
              maxStat={maxStat}
              color={statBarVariants({ stat: key })}
              natureEffect={natureMods[key]}
            />
          ))}
        </Stack>
      </CardContent>
    </Card>
  );
};
