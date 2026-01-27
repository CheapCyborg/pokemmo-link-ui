// ============================================================================
// APPLICATION CONFIG
// ============================================================================

/**
 * Generate PokeAPI item sprite URL from item name
 * Handles common formatting patterns:
 * - Spaces to dashes ("Tiny Mushroom" -> "tiny-mushroom")
 * - CamelCase to dash-separated ("TinyMushroom" -> "tiny-mushroom")
 * - Removes special characters
 */
export const getItemSpriteUrl = (itemName: string | null | undefined): string | null => {
  if (!itemName) {
    return null;
  }

  const formatted = itemName
    .trim()
    .replace(/([a-z])([A-Z])/g, '$1-$2') // CamelCase -> Camel-Case
    .toLowerCase()
    .replace(/\s+/g, '-') // Spaces -> dashes
    .replace(/[^a-z0-9-]/g, '') // Remove special chars
    .replace(/-+/g, '-'); // Deduplicate dashes

  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/${formatted}.png`;
};

export const CONFIG = {
  polling: {
    enabled: false,
    interval: 3000, // 3 seconds
    staleTime: 200000, // 3 min 20 sec
    retryDelay: 1000, // 1 second base
    maxRetries: 3,
  },
  query: {
    staleTime: {
      static: Infinity, // PokeAPI enrichment data (never changes)
      live: 1000, // Live game data (refetches frequently)
    },
    gcTime: 7 * 24 * 60 * 60 * 1000, // 7 days
  },
  api: {
    pokeapiUrl: 'https://pokeapi.co/api/v2',
    endpoints: {
      state: '/api/state',
      pokemon: '/api/pokemon',
      move: '/api/move',
      ability: '/api/ability',
    },
  },
  queryKeys: {
    pokemonSpecies: (slug: string | number) => ['pokemon', 'species', String(slug)],
    move: (id: string | number) => ['pokemon', 'move', String(id)],
    ability: (id: string | number) => ['pokemon', 'ability', String(id)],
  },
  sprites: {
    baseUrl: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon',
    paths: {
      animated: 'versions/generation-v/black-white/animated',
    },
  },
  containers: {
    party: {
      capacity: 6,
    },
    daycare: {
      capacity: 3, // 2 parents + 1 egg (usually) or just slots
    },
    pc: {
      slotsPerBox: 60,
      totalBoxes: 100, // Estimate
    },
  },
} as const;
