import type {
  ContainerType,
  DamageClass,
  EggGroup,
  Gender,
  GrowthRate,
  Nature,
  PokemonType,
  StatName,
  StatusCondition,
} from '@/utils/constants';
import type { HpColor, HpColorClass } from '@/utils/styles';
import type {
  CatchRateData,
  MonsterAbility,
  MonsterEvolution,
  MonsterHeldItem,
  MonsterLocation,
  MonsterMove,
  MonsterYields,
  PokemonLocation,
  RegionalDexNumbers,
} from '@/utils/game-data';

// ============================================================================
// Common Types
// ============================================================================

export type StandardBoxId = `box_${number}`;
export type ExtraBoxId = `extra_box_${number}`;
export type AccountBoxId = 'account_box';
export type BoxId = StandardBoxId | ExtraBoxId | AccountBoxId | 'unknown';

export type StatBlock = Record<StatName, number>;

export type PokemonAbility = {
  id: number;
  name: string;
  isHidden: boolean;
  slot: number;
  description?: string | null;
};

export type EnrichedMove = {
  id: number;
  name: string;
  displayName: string;
  description: string | null;
  type: PokemonType | null;
  power: number | null;
  accuracy: number | null;
  pp: number | null;
  damageClass: DamageClass | null;
  effectChance?: number | null;
};

// ============================================================================
// Species Data
// ============================================================================

export type PokemonSpeciesData = {
  pokedexId: number;
  name: string;
  displayName: string;
  types: PokemonType[];
  baseStats: StatBlock;

  height: number;
  weight: number;

  genderRate: number;
  captureRate: number | null;
  hatchCounter: number | null;
  eggGroups: EggGroup[];
  growthRate: GrowthRate | null;

  abilities: PokemonAbility[];

  sprite: string;
  sprites: {
    front_default: string | null;
    front_shiny: string | null;
    animated: string | null;
    animated_shiny: string | null;
  };

  // PokeMMO Specifics
  spawn_locations?: PokemonLocation[];
  catch_rate_info?: CatchRateData;
  available_regions?: string[];
  pokemmo_locations?: MonsterLocation[];
  pokemmo_abilities?: MonsterAbility[];
  pokemmo_evolutions?: MonsterEvolution[];
  pokemmo_pre_evolutions?: MonsterEvolution[];
  pokemmo_evolution_chain?: {
    base: { id: number; name: string } | null;
    stages: MonsterEvolution[][];
  };
  pokemmo_moves?: MonsterMove[];
  pokemmo_ev_yields?: MonsterYields;
  pokemmo_tiers?: string[];
  pokemmo_held_items?: MonsterHeldItem[];
  pokemmo_exp_type?: number;
  pokemmo_obtainable?: boolean;
  pokemmo_regions?: string[];
  pokemmo_bst?: number;
  pokemmo_dex_numbers?: RegionalDexNumbers;
};

// ============================================================================
// Instance Data
// ============================================================================

export type PokemonInstanceData = {
  uuid: string;
  nickname: string | null;
  ot_name: string | null;
  gender: Gender | null;
  nature: Nature | null;
  is_shiny: boolean;
  is_alpha: boolean;
  is_gift: boolean;
  catch_date: number | null;
  ball_id: number | null;
  ball_name: string | null;
  region_id: number | null;
  location: {
    container_type: ContainerType;
    container_id: number;
    capacity?: number;
    box_id: string | null;
    box_slot: number | null;
    slot: number | null;
  };
  level: number;
  xp: number;
  friendship: number | null;
  held_item: {
    id: number | null;
    name: string | null;
    displayName: string | null;
    description: string | null;
    sprite: string | null;
  };
  status: StatusCondition | null;
  hp: {
    current: number;
    max: number;
    percent: number;
    color: HpColor;
    colorClass: HpColorClass;
  };
  stats: {
    ivs: StatBlock;
    evs: StatBlock;
    total: StatBlock;
  };
  iv_perfection: {
    perfect_count: number;
    total_sum: number;
    percent: number;
  };
  ev_total: number;
  moves: EnrichedMove[];
  ability: PokemonAbility | null;
  visuals: {
    static: string | null;
    animated: string | null;
    preferred: string | null;
    cry: string | null;
  };
  displayName: string;
};

// ============================================================================
// Enriched Data
// ============================================================================

export type EnrichedPokemon = {
  species: PokemonSpeciesData;
  instance?: PokemonInstanceData;
};
