// ============================================================================
// CORE TYPE DEFINITIONS
// ============================================================================

export const STAT_NAMES = ['hp', 'atk', 'def', 'spa', 'spd', 'spe'] as const;
export type StatName = (typeof STAT_NAMES)[number];

export const POKEMON_TYPES = [
  'normal',
  'fire',
  'water',
  'grass',
  'electric',
  'ice',
  'fighting',
  'poison',
  'ground',
  'flying',
  'psychic',
  'bug',
  'rock',
  'ghost',
  'dragon',
  'dark',
  'steel',
  'fairy',
] as const;
export type PokemonType = (typeof POKEMON_TYPES)[number];

export const NATURE_NAMES = [
  'Adamant',
  'Bashful',
  'Bold',
  'Brave',
  'Calm',
  'Careful',
  'Docile',
  'Gentle',
  'Hardy',
  'Hasty',
  'Impish',
  'Jolly',
  'Lax',
  'Lonely',
  'Mild',
  'Modest',
  'Naive',
  'Naughty',
  'Quiet',
  'Quirky',
  'Rash',
  'Relaxed',
  'Sassy',
  'Serious',
  'Timid',
] as const;
export type Nature = (typeof NATURE_NAMES)[number];

export const STATUS_CONDITIONS = ['healthy', 'poisoned', 'burned', 'frozen', 'paralyzed', 'asleep'] as const;
export type StatusCondition = (typeof STATUS_CONDITIONS)[number];

export const GENDERS = ['male', 'female', 'genderless'] as const;
export type Gender = (typeof GENDERS)[number];

export const GROWTH_RATES = ['erratic', 'fast', 'medium', 'medium-fast', 'medium-slow', 'slow', 'fluctuating'] as const;
export type GrowthRate = (typeof GROWTH_RATES)[number];

export const EGG_GROUPS = [
  'monster',
  'water1',
  'bug',
  'flying',
  'field',
  'fairy',
  'grass',
  'human-like',
  'water3',
  'mineral',
  'amorphous',
  'water2',
  'ditto',
  'dragon',
  'undiscovered',
] as const;
export type EggGroup = (typeof EGG_GROUPS)[number];

// ============================================================================
// MOVE & BATTLE CONSTANTS
// ============================================================================

/**
 * Move damage class categories
 * @deprecated Phase 1: Exported but not yet used. Reserved for Phase 2+ move display/filtering
 */
export const DAMAGE_CLASSES = ['physical', 'special', 'status'] as const;
export type DamageClass = (typeof DAMAGE_CLASSES)[number];

// ============================================================================
// STAT LABELS & DISPLAY
// ============================================================================

export const STAT_LABELS = {
  hp: 'HP',
  atk: 'Atk',
  def: 'Def',
  spa: 'SpA',
  spd: 'SpD',
  spe: 'Spe',
} as const satisfies Record<StatName, string>;

// ============================================================================
// NATURE EFFECTS & MULTIPLIERS
// ============================================================================

export const NATURE_EFFECTS = {
  Adamant: { boost: 'atk', reduce: 'spa' },
  Bashful: { boost: null, reduce: null },
  Bold: { boost: 'def', reduce: 'atk' },
  Brave: { boost: 'atk', reduce: 'spe' },
  Calm: { boost: 'spd', reduce: 'atk' },
  Careful: { boost: 'spd', reduce: 'spa' },
  Docile: { boost: null, reduce: null },
  Gentle: { boost: 'spd', reduce: 'def' },
  Hardy: { boost: null, reduce: null },
  Hasty: { boost: 'spe', reduce: 'def' },
  Impish: { boost: 'def', reduce: 'spa' },
  Jolly: { boost: 'spe', reduce: 'spa' },
  Lax: { boost: 'def', reduce: 'spd' },
  Lonely: { boost: 'atk', reduce: 'def' },
  Mild: { boost: 'spa', reduce: 'def' },
  Modest: { boost: 'spa', reduce: 'atk' },
  Naive: { boost: 'spe', reduce: 'spd' },
  Naughty: { boost: 'atk', reduce: 'spd' },
  Quiet: { boost: 'spa', reduce: 'spe' },
  Quirky: { boost: null, reduce: null },
  Rash: { boost: 'spa', reduce: 'spd' },
  Relaxed: { boost: 'def', reduce: 'spe' },
  Sassy: { boost: 'spd', reduce: 'spe' },
  Serious: { boost: null, reduce: null },
  Timid: { boost: 'spe', reduce: 'atk' },
} as const satisfies Record<Nature, { boost: StatName | null; reduce: StatName | null }>;

export const NATURE_MULTIPLIERS: Record<Nature, Partial<Record<StatName, number>>> = Object.entries(NATURE_EFFECTS).reduce(
  (acc, [nature, effect]) => {
    const multipliers: Partial<Record<StatName, number>> = {};
    if (effect.boost) {
      multipliers[effect.boost] = 1.1;
    }
    if (effect.reduce) {
      multipliers[effect.reduce] = 0.9;
    }
    acc[nature as Nature] = multipliers;
    return acc;
  },
  {} as Record<Nature, Partial<Record<StatName, number>>>,
);

// ============================================================================
// NATURE UTILITIES
// ============================================================================

/**
 * Get the nature's effect on a specific stat
 * @param nature - Pokemon's nature
 * @param stat - Stat name to check
 * @returns 'boost' if +10%, 'reduce' if -10%, null if neutral
 */
export function getNatureStatModifier(nature: Nature, stat: StatName): 'boost' | 'reduce' | null {
  const effect = NATURE_EFFECTS[nature];
  if (effect.boost === stat) {
    return 'boost';
  }
  if (effect.reduce === stat) {
    return 'reduce';
  }
  return null;
}

/**
 * Get the numeric multiplier for a nature's effect on a stat
 * @param nature - Pokemon's nature
 * @param stat - Stat name to check
 * @returns 1.1 for boost, 0.9 for reduce, 1.0 for neutral
 */
export function getNatureMultiplier(nature: Nature, stat: StatName): number {
  return NATURE_MULTIPLIERS[nature][stat] ?? 1.0;
}
