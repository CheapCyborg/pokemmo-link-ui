import { TypeBadge } from '@/components/pokemon/GameBadge';
import { cardSectionVariants, genderIconVariants, inlineBadgeVariants, specialIndicatorVariants, textColorVariants, TYPOGRAPHY_SCALE } from '@/utils/styles';
import { cn } from '@/utils/Helpers';
import { Mars, Venus } from 'lucide-react';
import { PokemonAvatar } from '../PokemonAvatar';
import { PokemonCardBody } from './Body';
import { usePokemonCardContext } from './Context';

export type PokemonCardDenseProps = object;

export function PokemonCardDense() {
  const { pokemon } = usePokemonCardContext();
  const displayName = pokemon.instance?.displayName ?? pokemon.species.name;
  const isShiny = pokemon.instance?.is_shiny;
  const isAlpha = pokemon.instance?.is_alpha;
  const types = pokemon.species.types || [];

  return (
    <>
      {/* Header: Avatar + Name + Level */}
      <div className={cn('flex items-center gap-2 px-2 py-1.5', cardSectionVariants({ section: 'denseHeader' }))}>
        <PokemonAvatar
          pokemon={pokemon}
          size="xs"
          className={isAlpha ? 'drop-shadow-[0_0_4px_rgba(220,38,38,0.5)]' : ''}
        />
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <div className="flex min-w-0 items-center gap-1 overflow-hidden">
              <span className={cn('truncate text-xs font-bold', isShiny ? specialIndicatorVariants({ type: 'shiny' }) : textColorVariants({ role: 'bodyStrong' }))}>
                {displayName}
              </span>
              {pokemon.instance?.gender === 'female' && <Venus className={cn('h-3 w-3  ', genderIconVariants({ gender: 'female' }))} />}
              {pokemon.instance?.gender === 'male' && <Mars className={cn('h-3 w-3  ', genderIconVariants({ gender: 'male' }))} />}
              {/* {pokemon.instance?.held_item?.id && (
                <Package
                  className="h-3 w-3"
                  style={{ backgroundImage: `url(${item})`, backgroundSize: 'contain', backgroundRepeat: 'no-repeat', backgroundPosition: 'center' }}
                />
              )} */}
            </div>
            <span className={cn('px-1 py-0.5 font-mono font-bold  ', TYPOGRAPHY_SCALE['stat-label'], inlineBadgeVariants({ type: 'levelDense' }))}>
              Lv
              {pokemon.instance?.level}
            </span>
          </div>
          {/* Types */}
          <div className="flex gap-1">
            {types.map(type => (
              <TypeBadge
                key={type}
                type={type}
                size="xs"
                className={cn('w-auto h-auto gap-0.5 px-2', TYPOGRAPHY_SCALE['tiny-label'])}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Body: Stats */}
      <div className="">
        <PokemonCardBody className="px-2 pb-0" />
      </div>
    </>
  );
}
