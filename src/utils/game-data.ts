import itemsDataRaw from '@/utils/constants/pokemmo-items.json';
import locationsData from '@/utils/constants/pokemmo-locations.json' with { type: 'json' };
// import areasData from '@/utils/constants/pokemmo-areas.json' with { type: 'json' };
import monstersData from '@/utils/constants/pokemmo-monsters.json';
import movesDataRaw from '@/utils/constants/pokemmo-moves.json';
import pokedexData from '@/utils/constants/pokemmo-pokedex.json';

// ============================================================================
// ITEMS
// ============================================================================

export type PokemmoItem = {
  id: number;
  type: number;
  name: string;
  description: string;
};

const itemsData = itemsDataRaw as PokemmoItem[];

export const POKEMMO_ITEMS: Record<number, PokemmoItem> = itemsData.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<number, PokemmoItem>,
);

export function getItemName(id: number | null | undefined): string | null {
  if (id == null) {
    return null;
  }
  return POKEMMO_ITEMS[id]?.name ?? null;
}

export function getItem(id: number | null | undefined): PokemmoItem | null {
  if (id == null) {
    return null;
  }
  return POKEMMO_ITEMS[id] ?? null;
}

// ============================================================================
// MOVES
// ============================================================================

type PokemmoMoveRaw = {
  id: number;
  name: string;
  skill_damage_type: string;
  base_power: number;
  base_accuracy: number;
  base_pp: number;
  priority: number;
  type: string;
  target_type: number;
  true_damage: boolean;
};

export type PokemmoMove = {
  id: number;
  name: string;
  type: string;
  damageClass: string;
  power: number | null;
  accuracy: number | null;
  pp: number;
  priority: number;
  targetType: number;
  trueDamage: boolean;
};

const movesData = movesDataRaw as PokemmoMoveRaw[];

export const POKEMMO_MOVES: Record<number, PokemmoMove> = movesData.reduce(
  (acc, move) => {
    acc[move.id] = {
      id: move.id,
      name: move.name,
      type: move.type,
      damageClass: move.skill_damage_type,
      power: move.base_power > 0 ? move.base_power : null,
      accuracy: move.base_accuracy > 0 ? move.base_accuracy : null,
      pp: move.base_pp,
      priority: move.priority,
      targetType: move.target_type,
      trueDamage: move.true_damage,
    };
    return acc;
  },
  {} as Record<number, PokemmoMove>,
);

export function getMove(id: number | null | undefined): PokemmoMove | null {
  if (id == null) {
    return null;
  }
  return POKEMMO_MOVES[id] ?? null;
}

export function getMoveName(id: number | null | undefined): string | null {
  if (id == null) {
    return null;
  }
  return POKEMMO_MOVES[id]?.name ?? null;
}

export function getMoveByName(name: string): PokemmoMove | null {
  if (!name) {
    return null;
  }
  const normalized = name.toLowerCase().trim();
  return Object.values(POKEMMO_MOVES).find(m => m.name.toLowerCase() === normalized) ?? null;
}

// ============================================================================
// POKEDEX
// ============================================================================

export type RegionName = 'kanto' | 'hoenn' | 'unova' | 'sinnoh' | 'johto';

export type PokedexEntry = {
  id: number;
  kanto: number;
  hoenn: number;
  unova: number;
  sinnoh: number;
  johto: number;
};

export type RegionalDexNumbers = {
  kanto?: number;
  hoenn?: number;
  unova?: number;
  sinnoh?: number;
  johto?: number;
};

type PokedexDatabase = PokedexEntry[];

const POKEDEX: PokedexDatabase = pokedexData as PokedexDatabase;

const POKEDEX_BY_ID: Record<number, PokedexEntry> = POKEDEX.reduce(
  (acc, entry) => {
    acc[entry.id] = entry;
    return acc;
  },
  {} as Record<number, PokedexEntry>,
);

const POKEDEX_BY_REGION: Record<RegionName, Record<number, number>> = {
  kanto: {},
  hoenn: {},
  unova: {},
  sinnoh: {},
  johto: {},
};

POKEDEX.forEach((entry) => {
  if (entry.kanto > 0) {
    POKEDEX_BY_REGION.kanto[entry.kanto] = entry.id;
  }
  if (entry.hoenn > 0) {
    POKEDEX_BY_REGION.hoenn[entry.hoenn] = entry.id;
  }
  if (entry.unova > 0) {
    POKEDEX_BY_REGION.unova[entry.unova] = entry.id;
  }
  if (entry.sinnoh > 0) {
    POKEDEX_BY_REGION.sinnoh[entry.sinnoh] = entry.id;
  }
  if (entry.johto > 0) {
    POKEDEX_BY_REGION.johto[entry.johto] = entry.id;
  }
});

export function getPokedexEntry(id: number | null | undefined): PokedexEntry | null {
  if (id == null) {
    return null;
  }
  return POKEDEX_BY_ID[id] ?? null;
}

export function getRegionalDexNumber(
  id: number | null | undefined,
  region: RegionName,
): number | null {
  if (id == null) {
    return null;
  }
  const entry = POKEDEX_BY_ID[id];
  if (!entry) {
    return null;
  }
  return entry[region] || 0;
}

export function getRegionalDexNumbers(id: number | null | undefined): RegionalDexNumbers | null {
  if (id == null) {
    return null;
  }
  const entry = POKEDEX_BY_ID[id];
  if (!entry) {
    return null;
  }
  return {
    kanto: entry.kanto || undefined,
    hoenn: entry.hoenn || undefined,
    unova: entry.unova || undefined,
    sinnoh: entry.sinnoh || undefined,
    johto: entry.johto || undefined,
  };
}

// ============================================================================
// LOCATIONS
// ============================================================================

export type PokemonLocation = {
  region: string;
  map: string;
  subarea?: string;
  method: string;
  levels?: string;
  time?: string;
  rate?: string;
  rarity?: string;
};

export type CatchRateData = {
  pokeball?: {
    fullHp: number;
    oneHp: number;
    fullHpAsleep: number;
    oneHpAsleep: number;
  };
  great?: {
    fullHp: number;
    oneHp: number;
    fullHpAsleep: number;
    oneHpAsleep: number;
  };
  ultra?: {
    fullHp: number;
    oneHp: number;
    fullHpAsleep: number;
    oneHpAsleep: number;
  };
  quick?: {
    fullHp: number;
    oneHp: number;
    fullHpAsleep: number;
    oneHpAsleep: number;
  };
  dusk?: {
    fullHp: number;
    oneHp: number;
    fullHpAsleep: number;
    oneHpAsleep: number;
  };
};

export type PokemonLocationData = {
  pokedex?: string;
  locations: PokemonLocation[];
  catchRates?: CatchRateData;
};

export type AreaSpawnEntry = {
  pokemon: string;
  method: string;
  rarity?: string;
};

export type RegionAreasData = Record<string, AreaSpawnEntry[]>;

const locations = locationsData as Record<string, PokemonLocationData>;
// const areas = areasData as Record<string, RegionAreasData>;

function normalizeKey(name: string): string {
  return name
    .toLowerCase()
    .trim()
    .normalize('NFKD')
    .replace(/[\u0300-\u036F]/g, '')
    .replace(/['"`]/g, '')
    .replace(/\./g, ' ')
    .replace(/\s+/g, '-')
    .replace(/:/g, '-')
    .replace(/♀/g, '-female')
    .replace(/♂/g, '-male');
}

export function getLocationData(nameOrId: string | number): PokemonLocationData | null {
  if (!nameOrId) {
    return null;
  }

  let key: string;
  if (typeof nameOrId === 'number') {
    const entry = getPokedexEntry(nameOrId);
    if (!entry) {
      return null;
    }
    // We don't have a direct ID -> Name mapping here easily without importing monsters
    // But we can try to find it in monsters data if we had it.
    // For now, let's assume name is passed or we rely on monsters data being available.
    // Wait, I can use monstersData to get name from ID.
    const monster = (monstersData as any[]).find((m: any) => m.id === nameOrId);
    if (!monster) {
      return null;
    }
    key = normalizeKey(monster.name);
  } else {
    key = normalizeKey(nameOrId);
  }

  return locations[key] ?? null;
}

export function getAvailableRegions(nameOrId: string | number): string[] {
  const data = getLocationData(nameOrId);
  if (!data?.locations) {
    return [];
  }
  return Array.from(new Set(data.locations.map(l => l.region)));
}

export function getCatchRate(nameOrId: string | number): CatchRateData | null {
  const data = getLocationData(nameOrId);
  return data?.catchRates ?? null;
}

// ============================================================================
// MONSTERS
// ============================================================================

// Simplified Monster Types (inferred from usage)
export type MonsterAbility = {
  id: number;
  name: string;
};

export type MonsterMove = {
  id: number;
  name: string;
  type: string; // MoveLearnMethod
  level?: number;
};

export type MonsterStats = {
  hp: number;
  attack: number;
  defense: number;
  speed: number;
  sp_attack: number;
  sp_defense: number;
};

// Using 'any' for the raw monster data to avoid huge interface definition
// but we can define a partial one if needed.
const monsters = monstersData as any[];

export function getMonsterByName(name: string) {
  if (!name) {
    return null;
  }
  return monsters.find(m => m.name.toLowerCase() === name.toLowerCase()) ?? null;
}

export function getMonsterById(id: number) {
  return monsters.find(m => m.id === id) ?? null;
}

export function getMonsterMoves(id: number): MonsterMove[] {
  const monster = getMonsterById(id);
  return monster?.moves ?? [];
}

export function getMonsterAbilities(id: number): MonsterAbility[] {
  const monster = getMonsterById(id);
  return monster?.abilities ?? [];
}

export function getMonsterStats(id: number): MonsterStats | null {
  const monster = getMonsterById(id);
  return monster?.stats ?? null;
}

export function getMonsterEvolutions(id: number) {
  const monster = getMonsterById(id);
  return monster?.evolutions ?? [];
}

export function getMonsterHeldItems(id: number) {
  const monster = getMonsterById(id);
  return monster?.held_items ?? [];
}

export function getMonsterEggGroups(id: number): string[] {
  const monster = getMonsterById(id);
  return monster?.egg_groups ?? [];
}

export function getMonsterBST(id: number): number {
  const stats = getMonsterStats(id);
  if (!stats) {
    return 0;
  }
  return stats.hp + stats.attack + stats.defense + stats.speed + stats.sp_attack + stats.sp_defense;
}

export type MonsterYields = {
  exp: number;
  ev_hp: number;
  ev_attack: number;
  ev_defense: number;
  ev_speed: number;
  ev_sp_attack: number;
  ev_sp_defense: number;
};

export function getMonsterYields(id: number): MonsterYields | null {
  const monster = getMonsterById(id);
  if (!monster) {
    return null;
  }
  return {
    exp: monster.exp_yield ?? 0,
    ev_hp: monster.ev_yield_hp ?? 0,
    ev_attack: monster.ev_yield_attack ?? 0,
    ev_defense: monster.ev_yield_defense ?? 0,
    ev_speed: monster.ev_yield_speed ?? 0,
    ev_sp_attack: monster.ev_yield_sp_attack ?? 0,
    ev_sp_defense: monster.ev_yield_sp_defense ?? 0,
  };
}

export function isMonsterObtainable(id: number): boolean {
  return !!getMonsterById(id);
}

export function getMonsterLocations(id: number) {
  const monster = getMonsterById(id);
  return monster?.locations ?? [];
}

export function getEvolutionChain(id: number) {
  // Placeholder if complex logic needed, otherwise just return evolutions
  return getMonsterEvolutions(id);
}

export function getMonsterPreEvolutions(id: number) {
  const monster = getMonsterById(id);
  return monster?.pre_evolutions ?? [];
}

export function getMonsterRegions(id: number) {
  // Inferred from usage
  return getAvailableRegions(id);
}

export function getMonsterTiers(id: number) {
  const monster = getMonsterById(id);
  return monster?.tiers ?? [];
}

export type MonsterEvolution = {
  id: number;
  name: string;
  type: string;
  val?: number | string;
  item_name?: string;
};

export type MonsterHeldItem = {
  id: number;
  name: string;
  sprite?: string;
};

export type MonsterLocation = {
  map_id: number;
  map_name: string;
  region_id: number;
  region_name: string;
  method: string;
  rarity: string;
  min_level: number;
  max_level: number;
};
