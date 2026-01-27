import { useCallback, useState } from 'react';
import type { EnrichedPokemon } from '@/types/pokemon';

export type PokemonModalState = {
  isOpen: boolean;
  selectedPokemon: EnrichedPokemon | null;
};

export type PokemonModalActions = {
  open: (pokemon: EnrichedPokemon) => void;
  close: () => void;
  toggle: () => void;
};

export function usePokemonModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedPokemon, setSelectedPokemon]
    = useState<EnrichedPokemon | null>(null);

  const open = useCallback((pokemon: EnrichedPokemon) => {
    setSelectedPokemon(pokemon);
    setIsOpen(true);
  }, []);

  const close = useCallback(() => {
    setIsOpen(false);
    // Keep selectedPokemon for exit animation
    setTimeout(() => setSelectedPokemon(null), 300);
  }, []);

  const toggle = useCallback(() => {
    setIsOpen(prev => !prev);
  }, []);

  const state: PokemonModalState = {
    isOpen,
    selectedPokemon,
  };

  const actions: PokemonModalActions = {
    open,
    close,
    toggle,
  };

  return { state, actions };
}
