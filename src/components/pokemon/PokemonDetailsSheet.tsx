/* eslint-disable react-hooks-extra/no-direct-set-state-in-use-effect */
'use client';

import type { EnrichedPokemon } from '@/types/pokemon';
import { imageCache } from '@/utils/imageCache';
import { Flame, Sparkles, Volume2 } from 'lucide-react';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { PokemonQuickInfo } from './PokemonQuickInfo';
import { PokemonStats } from './PokemonStats';

type PokemonDetailsSheetProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  pokemon: EnrichedPokemon | null | undefined;
};

export function PokemonDetailsSheet({ open, onOpenChange, pokemon }: PokemonDetailsSheetProps) {
  // Zero logic - ALL values pre-computed
  const isShiny = pokemon?.instance?.is_shiny;
  const isAlpha = pokemon?.instance?.is_alpha;
  const displayName = pokemon?.instance?.displayName || pokemon?.species?.displayName || '';
  const abilityDescription = pokemon?.instance?.ability?.description;

  // Sprite - pre-computed with fallbacks already handled
  const preferredSprite = pokemon?.instance?.visuals.preferred || pokemon?.species?.sprites.front_default || '';
  const [modalImgSrc, setModalImgSrc] = useState<string>(preferredSprite);

  useEffect(() => {
    setModalImgSrc(preferredSprite);
  }, [preferredSprite]);

  // Audio playback
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const playCry = () => {
    if (!pokemon?.instance?.visuals.cry) {
      return;
    }

    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }

    const audio = new Audio(pokemon.instance.visuals.cry);
    audio.volume = 0.5;
    audioRef.current = audio;
    audio.play().catch(e => console.error('Failed to play cry', { error: e }));
  };

  if (!pokemon) {
    return null;
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="flex h-full w-full flex-col p-0 sm:max-w-xl lg:max-w-2xl">
        {/* Fixed Header */}
        <SheetHeader className="  space-y-0 px-6 pt-6">
          <div className="flex items-start gap-4">
            {/* Pokemon Image */}
            <div className="relative  ">
              <Image
                src={modalImgSrc}
                alt={displayName}
                width={80}
                height={80}
                unoptimized
                className={`h-20 w-20 object-contain [image-rendering:pixelated] ${
                  isAlpha ? 'drop-shadow-[0_0_8px_rgba(220,38,38,0.7)]' : ''
                }`}
                onError={() => {
                  const fallbackSprite = pokemon.instance?.visuals.static || pokemon.species.sprites.front_default || '';
                  if (modalImgSrc !== fallbackSprite) {
                    imageCache.reportError(modalImgSrc);
                    setModalImgSrc(fallbackSprite);
                  }
                }}
              />
              <div className="absolute -top-1 -right-1 flex flex-col items-end gap-1">
                {isAlpha && <Flame className="h-4 w-4 fill-red-500 text-red-500" aria-label="Alpha" />}
                {isShiny && <Sparkles className="h-4 w-4 fill-yellow-500 text-yellow-500" aria-label="Shiny" />}
              </div>
            </div>

            {/* Title & Quick Info */}
            <div className="min-w-0 flex-1">
              <SheetTitle className="flex items-center gap-2 text-xl font-bold text-slate-900 dark:text-slate-100">
                <span className="truncate">{displayName}</span>
                <span className={`  text-sm font-medium text-slate-500 dark:text-slate-400`}>
                  #
                  {pokemon.species.pokedexId}
                </span>
                <button
                  type="button"
                  onClick={playCry}
                  className="ml-auto cursor-pointer text-slate-400 transition-colors hover:text-slate-600 dark:hover:text-slate-300"
                  title="Play Cry"
                >
                  <Volume2 className="h-5 w-5" />
                </button>
              </SheetTitle>

              <div className="mt-2">
                <PokemonQuickInfo pokemon={pokemon} />
              </div>
            </div>
          </div>

          <Separator className="mt-6" />
        </SheetHeader>

        {/* Scrollable Content */}
        <ScrollArea className="min-h-0 flex-1 overflow-y-auto">
          <div className="space-y-6 px-6 py-6">
            {/* Stats Section */}
            <section>
              <h3 className="mb-3 text-sm font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                Base Stats & IVs/EVs
              </h3>
              <PokemonStats pokemon={pokemon} />
            </section>

            {/* Moves & Ability Accordion */}
            <Accordion type="multiple" defaultValue={['moves', 'ability']} className="w-full">
              <AccordionItem value="moves">
                <AccordionTrigger className="text-sm font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                  Moveset
                </AccordionTrigger>
                <AccordionContent>
                  <div className="grid grid-cols-1 gap-2 pt-2 sm:grid-cols-2">
                    {pokemon.instance?.moves.map((move, i) => (
                      <div
                        // eslint-disable-next-line react/no-array-index-key
                        key={`${move.name}-${i}`}
                        className="flex flex-col rounded-lg border border-slate-200 bg-slate-50 p-2.5 dark:border-slate-700 dark:bg-slate-800/50"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-slate-700 dark:text-slate-200">
                            {move.displayName || move.name}
                          </span>
                          <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                            PP
                            {' '}
                            {move.pp}
                          </span>
                        </div>
                        <div className="mt-1 flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                          {move.type && (
                            <span className="font-medium uppercase">
                              {move.type}
                            </span>
                          )}
                          {move.damageClass && (
                            <>
                              <span>•</span>
                              <span className="capitalize">{move.damageClass}</span>
                            </>
                          )}
                          {move.power && (
                            <>
                              <span>•</span>
                              <span>
                                Pwr
                                {' '}
                                {move.power}
                              </span>
                            </>
                          )}
                        </div>
                      </div>
                    ))}
                    {(!pokemon.instance?.moves || pokemon.instance.moves.length === 0) && (
                      <div className="col-span-full py-4 text-center text-sm text-slate-400 italic">
                        No moves data available
                      </div>
                    )}
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="ability">
                <AccordionTrigger className="text-sm font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                  Ability
                </AccordionTrigger>
                <AccordionContent>
                  <div className="space-y-3 pt-2">
                    {/* Current Ability */}
                    <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 dark:border-slate-700 dark:bg-slate-800/50">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-slate-900 dark:text-slate-100">
                          {pokemon.instance?.ability?.name
                            ? pokemon.instance.ability.name.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')
                            : 'Unknown Ability'}
                        </span>
                        {pokemon.instance?.ability?.isHidden && (
                          <span className="rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-bold tracking-wide text-amber-700 uppercase dark:bg-amber-900/30 dark:text-amber-400">
                            Hidden
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                        {abilityDescription || 'No description available.'}
                      </p>
                    </div>

                    {/* All Possible Abilities */}
                    {pokemon.species.abilities && pokemon.species.abilities.length > 1 && (
                      <div>
                        <div className="mb-2 text-xs font-semibold text-slate-500 dark:text-slate-400">All Possible Abilities</div>
                        <div className="space-y-2">
                          {pokemon.species.abilities.map((ability, idx) => (
                            <div
                              key={idx}
                              className="rounded-lg border border-slate-200 bg-slate-50/50 p-2 dark:border-slate-700/50 dark:bg-slate-800/30"
                            >
                              <div className="flex items-center gap-2">
                                <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                                  {ability.name.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
                                </span>
                                {ability.isHidden && (
                                  <span className="rounded bg-amber-100 px-1 py-0.5 text-[9px] font-bold tracking-wide text-amber-700 uppercase dark:bg-amber-900/30 dark:text-amber-400">
                                    Hidden
                                  </span>
                                )}
                              </div>
                              {ability.description && (
                                <p className="mt-0.5 text-xs leading-relaxed text-slate-500 dark:text-slate-500">
                                  {ability.description}
                                </p>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="items">
                <AccordionTrigger className="text-sm font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                  Items
                </AccordionTrigger>
                <AccordionContent>
                  <div className="space-y-3 pt-2">
                    {/* Current Held Item */}
                    {pokemon.instance?.held_item?.name
                      ? (
                          <div>
                            <div className="mb-2 text-xs font-semibold text-slate-500 dark:text-slate-400">Currently Holding</div>
                            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 dark:border-slate-700 dark:bg-slate-800/50">
                              <div className="flex items-start gap-3">
                                {pokemon.instance.held_item.sprite && (
                                  <Image
                                    src={pokemon.instance.held_item.sprite}
                                    alt={pokemon.instance.held_item.displayName || pokemon.instance.held_item.name}
                                    width={24}
                                    height={24}
                                    unoptimized
                                    className="h-6 w-6 object-contain [image-rendering:pixelated]"
                                  />
                                )}
                                <div className="flex-1">
                                  <div className="font-bold text-slate-900 dark:text-slate-100">
                                    {pokemon.instance.held_item.displayName || pokemon.instance.held_item.name}
                                  </div>
                                  {pokemon.instance.held_item.description && (
                                    <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                                      {pokemon.instance.held_item.description}
                                    </p>
                                  )}
                                </div>
                              </div>
                            </div>
                          </div>
                        )
                      : (
                          <div className="rounded-lg border border-slate-200/50 bg-slate-50/50 p-3 text-center dark:border-slate-700/50 dark:bg-slate-800/30">
                            <p className="text-sm text-slate-500 italic dark:text-slate-400">Not holding any item</p>
                          </div>
                        )}

                    {/* Wild Held Items */}
                    {pokemon.species.pokemmo_held_items && pokemon.species.pokemmo_held_items.length > 0 && (
                      <div>
                        <div className="mb-2 text-xs font-semibold text-slate-500 dark:text-slate-400">Wild Held Items</div>
                        <div className="space-y-2">
                          {pokemon.species.pokemmo_held_items.map((item, idx) => (
                            <div
                              key={idx}
                              className="rounded-lg border border-slate-200 bg-slate-50/50 p-2 dark:border-slate-700/50 dark:bg-slate-800/30"
                            >
                              <div className="flex items-center gap-2">
                                {item.sprite && (
                                  <Image
                                    src={item.sprite}
                                    alt={item.name}
                                    width={24}
                                    height={24}
                                    unoptimized
                                    className="h-6 w-6 object-contain [image-rendering:pixelated]"
                                  />
                                )}
                                <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                                  {item.name}
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="details">
                <AccordionTrigger className="text-sm font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                  Details
                </AccordionTrigger>
                <AccordionContent>
                  <div className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-2">
                    <div className="space-y-1">
                      <div className="text-xs text-slate-500 dark:text-slate-400">Original Trainer</div>
                      <div className="font-medium text-slate-700 dark:text-slate-200">
                        {pokemon.instance?.ot_name || 'Unknown'}
                      </div>
                    </div>
                    <div className="space-y-1">
                      <div className="text-xs text-slate-500 dark:text-slate-400">Caught Date</div>
                      <div className="font-medium text-slate-700 dark:text-slate-200">
                        {pokemon.instance?.catch_date
                          ? new Date(pokemon.instance.catch_date * 1000).toLocaleDateString()
                          : 'Unknown'}
                      </div>
                    </div>
                    <div className="space-y-1">
                      <div className="text-xs text-slate-500 dark:text-slate-400">Region</div>
                      <div className="font-medium text-slate-700 dark:text-slate-200">
                        {pokemon.instance?.region_id !== undefined && pokemon.instance?.region_id !== null
                          ? ['Kanto', 'Hoenn', 'Sinnoh', 'Unova'][pokemon.instance.region_id] || `Region ${pokemon.instance.region_id}`
                          : 'Unknown'}
                      </div>
                    </div>
                    <div className="space-y-1">
                      <div className="text-xs text-slate-500 dark:text-slate-400">Ball</div>
                      <div className="font-medium text-slate-700 dark:text-slate-200">
                        {pokemon.instance?.ball_name || 'Pokeball'}
                      </div>
                    </div>
                    <div className="space-y-1">
                      <div className="text-xs text-slate-500">UUID</div>
                      <div className="truncate font-mono text-xs text-slate-500" title={pokemon.instance?.uuid}>
                        {pokemon.instance?.uuid || 'N/A'}
                      </div>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </ScrollArea>
      </SheetContent>
    </Sheet>
  );
}
