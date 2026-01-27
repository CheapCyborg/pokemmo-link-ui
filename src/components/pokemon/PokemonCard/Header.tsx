import { NatureBadge, TypeBadge } from '@/components/pokemon/GameBadge';
import { cn } from '@/utils/Helpers';
import { getItemSpriteUrl } from '@/utils/constants';
import type { CardContext } from '@/utils/constants';
import { cardSectionVariants, genderIconVariants, inlineBadgeVariants, specialIndicatorVariants, textColorVariants, TYPOGRAPHY_SCALE } from '@/utils/styles';
import { toTitleCase } from '@/utils/pokemon/enrichment';
import { Flame, Mars, Sparkles, Venus } from 'lucide-react';
import { PokemonAvatar } from '../PokemonAvatar';
import { usePokemonCardContext } from './Context';

export type PokemonCardHeaderProps = {
  showOwner?: boolean; // Phase 2: Shows owner badge
  context?: CardContext;
  className?: string;
};

/**
 * PokemonCard.Header displays avatar, name, types, and metadata.
 */
export function PokemonCardHeader({ showOwner: _showOwner = false, context, className }: PokemonCardHeaderProps) {
  const { pokemon, owner: _owner, isHovered } = usePokemonCardContext();

  const displayName = pokemon.instance?.displayName ?? pokemon.species.displayName;
  const speciesName = pokemon.species.displayName;
  const dexNum = `#${String(pokemon.species.pokedexId).padStart(3, '0')}`;
  const perfectIvCount = pokemon.instance?.iv_perfection.perfect_count ?? 0;
  const isShiny = pokemon.instance?.is_shiny;
  const isAlpha = pokemon.instance?.is_alpha;
  const item = getItemSpriteUrl(pokemon.instance?.held_item?.name || '');

  return (
    <div
      className={cn(
        ` flex flex-col p-2 pb-2 gap-4 group-hover:from-indigo-100 group-hover:to-indigo-50 dark:group-hover:from-indigo-950/40 dark:group-hover:to-slate-800 transition-colors duration-300`,
        cardSectionVariants({ section: 'header' }),
        className,
      )}
    >
      {/* Top Row: Dex/Status + Level/IV - Consistent spacing */}
      <div className="flex w-full items-start justify-between">
        {/* Left: Dex number, Alpha, Shiny */}
        <div className="flex items-center gap-1">
          <div className={cn('font-mono text-sm font-bold', textColorVariants({ role: 'muted' }))}>
            {dexNum}
          </div>
          {(isAlpha || isShiny) && (
            <div className="flex gap-2">
              {isAlpha && (
                <span className="inline-flex items-center justify-center rounded-md bg-slate-900/85 px-2 py-0.5 leading-none shadow-sm dark:bg-slate-950/90">
                  <Flame className={cn('h-3 w-3', specialIndicatorVariants({ type: 'alpha' }))} aria-label="Alpha" />
                </span>
              )}
              {isShiny && (
                <span className="inline-flex items-center justify-center rounded-md bg-slate-900/85 px-2 py-0.5 leading-none shadow-sm dark:bg-slate-950/90">
                  <Sparkles className={cn('h-3 w-3', specialIndicatorVariants({ type: 'shiny' }))} aria-label="Shiny" />
                </span>
              )}
            </div>
          )}
        </div>

        {/* Right: Level/IV - Grid layout for consistent alignment */}
        <div className="grid grid-rows-[auto_auto] items-start justify-items-end gap-0.5">
          <div className={cn('rounded-md px-2 py-0.5 shadow-sm', TYPOGRAPHY_SCALE['stat-value'], inlineBadgeVariants({ type: 'level' }))}>
            Lv
            {' '}
            {pokemon.instance?.level ?? '?'}
          </div>
          <div className="flex min-h-3.5 items-start justify-end">
            {perfectIvCount > 0 && (
              <span className={cn('inline-block px-1.5 py-0.5 whitespace-nowrap', TYPOGRAPHY_SCALE['badge-text'], inlineBadgeVariants({ type: 'ivCount' }))}>
                {perfectIvCount}
                x31
              </span>
            )}
          </div>
        </div>
      </div>
      {' '}
      {/* Main Content: Avatar + Info */}
      <div className="flex justify-around gap-1.5">
        {/* Left Column: Avatar - Fixed width container for consistent alignment */}
        <div className="flex shrink-0 items-center justify-center">

          <PokemonAvatar
            pokemon={pokemon}
            size={context === 'party' ? 'xl' : 'lg'}
            isHovered={isHovered}
            className={isAlpha ? 'drop-shadow-[0_0_6px_rgba(220,38,38,0.7)]' : 'drop-shadow-sm'}
          />
        </div>

        {/* Right Column: Info */}
        <div className="flex h-full min-w-0 flex-col justify-between gap-0.5">
          <div className="flex flex-col gap-0.5">
            {/* Name + Gender */}
            <div className="flex h-5 items-center gap-1">
              <h3 className={cn('truncate text-lg leading-tight font-extrabold', textColorVariants({ role: 'heading' }))}>
                {displayName}
              </h3>
              {pokemon.instance?.gender === 'female' && <Venus className={cn('h-4 w-4', genderIconVariants({ gender: 'female' }))} />}
              {pokemon.instance?.gender === 'male' && <Mars className={cn('h-4 w-4', genderIconVariants({ gender: 'male' }))} />}
            </div>

            {/* Species Name */}
            <div className="flex min-h-3.5 gap-1 *:items-center">
              <p className={cn('truncate leading-tight font-medium tracking-wide uppercase', TYPOGRAPHY_SCALE['badge-text'], textColorVariants({ role: 'secondary' }))}>
                {speciesName}
                {context === 'daycare' && (
                  <span className={cn('mr-auto ml-0 justify-self-start rounded-full px-1.5 py-0.5', TYPOGRAPHY_SCALE['badge-text'], 'font-bold', inlineBadgeVariants({ type: 'daycare' }))}>
                    (
                    Unknown
                    )
                  </span>
                )}
              </p>
              {!!pokemon.instance?.held_item?.id && item && (
                <img
                  src={item}
                  alt={pokemon.instance.held_item.name || 'Held item'}
                  className="h-4 w-4"
                  title={toTitleCase(pokemon.instance.held_item.name || '')}
                />
              )}
              <></>
            </div>

            {/* Badges Row */}
            <div className="mt-0.5 flex min-h-5 flex-col gap-2">
              {pokemon.instance?.nature && (
                <div className="flex">
                  <NatureBadge
                    nature={pokemon.instance.nature}
                    size="xs"
                    className="w-auto px-2"
                  />
                </div>
              )}
              <div className="flex gap-1">
                {pokemon.species.types.map(type => (
                  <TypeBadge
                    key={type}
                    type={type}
                    size="xs"
                    className="w-auto gap-1 px-1.5"
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Ability */}
          <div className="mt-0.5 flex   items-baseline gap-1 overflow-hidden text-sm leading-tight">
            <span className={cn('font-bold tracking-wider uppercase', TYPOGRAPHY_SCALE['stat-value'], textColorVariants({ role: 'muted' }))}>
              Ability
            </span>
            {pokemon.instance?.ability
              ? (
                  <div className="flex min-w-0 items-baseline">
                    <span
                      className={cn('truncate font-semibold', textColorVariants({ role: pokemon.instance.ability.isHidden ? 'abilityHidden' : 'abilityNormal' }))}
                    >
                      {toTitleCase(pokemon.instance.ability.name)}
                    </span>
                    {pokemon.instance.ability.isHidden && (
                      <span className={cn('ml-0.5 font-bold text-amber-600 dark:text-amber-400', TYPOGRAPHY_SCALE['badge-text'])}>(H)</span>
                    )}
                  </div>
                )
              : (
                  <span className={cn('truncate font-semibold italic', textColorVariants({ role: 'placeholder' }))}>Unknown</span>
                )}
          </div>
        </div>
      </div>
    </div>
  );
}
