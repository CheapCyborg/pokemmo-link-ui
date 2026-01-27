import { cn } from '@/utils/Helpers';
import {
  STAT_LABELS,
  STAT_NAMES,
} from '@/utils/constants';
import {
  cardSectionVariants,
  getEVColorClasses,
  getIVColorClasses,
  textColorVariants,
  TYPOGRAPHY_SCALE,
} from '@/utils/styles';
import { usePokemonCardContext } from './Context';

export type PokemonCardBodyProps = {
  showIVs?: boolean; // Phase 2: Controlled by permissions
  showEVs?: boolean; // Phase 2: Controlled by permissions
  className?: string;
};

/**
 * PokemonCard.Body displays compact stats grid.
 */
export function PokemonCardBody({ showIVs, showEVs, className }: PokemonCardBodyProps) {
  const { pokemon, permissions } = usePokemonCardContext();

  // Phase 2: Check permissions, Phase 1: showIVs/showEVs undefined = use defaults
  const canViewIVs = showIVs ?? permissions?.canViewIVs ?? true;
  const canViewEVs = showEVs ?? permissions?.canViewEVs ?? true;

  return (
    <div className={cn('px-3 pb-2', className)}>
      {/* Compact Stats Grid */}
      <div className={cn('grid grid-cols-6', cardSectionVariants({ section: 'statsGrid' }))}>
        {STAT_NAMES.map((key) => {
          const label = STAT_LABELS[key];
          const val = pokemon.instance?.stats.total[key] ?? pokemon.species.baseStats[key];
          const ev = pokemon.instance?.stats.evs[key];
          const iv = pokemon.instance?.stats.ivs[key];
          return (
            <div key={key} className="flex flex-col items-center">
              <span className={cn('font-bold uppercase', TYPOGRAPHY_SCALE['stat-label'], textColorVariants({ role: 'muted' }))}>{label}</span>
              {canViewIVs && iv !== undefined && (
                <div className="flex h-3 items-center justify-center">
                  <span
                    className={`${TYPOGRAPHY_SCALE['stat-meta']} leading-none font-bold ${getIVColorClasses(iv)}`}
                  >
                    {iv}
                  </span>
                </div>
              )}
              <span className={cn('font-mono leading-none font-bold', TYPOGRAPHY_SCALE['stat-value'], textColorVariants({ role: 'body' }))}>
                {val}
              </span>
              {canViewEVs && ev !== undefined && (
                <div className="flex h-3 items-center justify-center">
                  <span className={`${TYPOGRAPHY_SCALE['stat-meta']} font-bold ${getEVColorClasses(ev)}`}>
                    {ev}
                  </span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
