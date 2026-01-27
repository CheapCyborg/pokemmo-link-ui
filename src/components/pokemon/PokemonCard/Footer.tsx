import { cn } from '@/utils/Helpers';
import { cardSectionVariants, progressBarVariants, textColorVariants, TYPOGRAPHY_SCALE } from '@/utils/styles';
import { getLevelProgress } from '@/utils/pokemon/progression';
import { usePokemonCardContext } from './Context';

export type PokemonCardFooterProps = {
  className?: string;
};

/**
 * PokemonCard.Footer displays XP bar and OT info.
 */
export function PokemonCardFooter({ className }: PokemonCardFooterProps) {
  const { pokemon } = usePokemonCardContext();

  return (
    <div
      className={cn(
        'px-2 py-1.5 flex flex-col gap-1',
        TYPOGRAPHY_SCALE['stat-meta'],
        cardSectionVariants({ section: 'footer' }),
        textColorVariants({ role: 'footerText' }),
        className,
      )}
    >
      {/* HP Bar */}
      {pokemon.instance?.hp != null && (
        <div className="flex items-center gap-1">
          <span className={cn('w-3 font-bold', TYPOGRAPHY_SCALE['tiny-label'])}>HP</span>
          <div className={progressBarVariants({ type: 'hp' })}>
            <div
              className={cn(`h-full transition-all duration-500`, pokemon.instance?.hp.colorClass)}
              style={{ width: `${pokemon.instance?.hp.percent}%` }}
            />
          </div>
        </div>
      )}
      {/* XP Bar */}
      {pokemon.instance?.xp != null && pokemon.instance?.level != null && (
        <div className="flex items-center gap-1">
          <span className={cn('w-3 font-bold', TYPOGRAPHY_SCALE['tiny-label'])}>XP</span>
          <div className={progressBarVariants({ type: 'xp' })}>
            <div
              className="h-full bg-blue-500 transition-all duration-500 dark:bg-blue-400"
              style={{
                width: `${getLevelProgress(
                  pokemon.instance.xp,
                  pokemon.instance.level,
                  pokemon.species.growthRate || undefined,
                )}%`,
              }}
            />
          </div>
        </div>
      )}
      <div className="flex w-full items-center justify-between">
        <span className="truncate">
          OT:
          {' '}
          {pokemon.instance?.ot_name ?? 'Unknown'}
        </span>
        <span className="font-mono">
          ID:
          {' '}
          {pokemon.instance?.uuid ?? pokemon.species.pokedexId ?? '???'}
        </span>
      </div>
    </div>
  );
}
