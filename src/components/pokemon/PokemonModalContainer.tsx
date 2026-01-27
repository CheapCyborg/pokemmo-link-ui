import { Sheet, SheetContent } from '@/components/ui/sheet';
import type { EnrichedPokemon } from '@/types/pokemon';
import { PokemonDetails } from './PokemonDetails';

type PokemonModalContainerProps = {
  pokemon: EnrichedPokemon | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function PokemonModalContainer({
  pokemon,
  open,
  onOpenChange,
}: PokemonModalContainerProps) {
  if (!pokemon) {
    return null;
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="flex h-full w-full flex-col p-0 sm:max-w-xl lg:max-w-2xl">
        <PokemonDetails pokemon={pokemon} />
      </SheetContent>
    </Sheet>
  );
}
