import type { CONTAINER_TYPES, NATURE_NAMES } from '@/utils/constants';

// ============================================================================
// Raw Dump Types (from Agent)
// ============================================================================

export type PokeDumpMon = {
  slot?: number;
  box_id?: string | null;
  box_slot?: number | null;
  pokeapi_override?: string | null;

  identity: {
    uuid?: number;
    species_id: number;
    form_id?: number;
    personality_value?: number;
    nickname?: string | null;
    ot_name?: string | null;
    is_shiny?: boolean;
    is_alpha?: boolean;
    is_gift?: boolean;
    gender?: string | null;
    nature?: (typeof NATURE_NAMES)[number] | string | null;
    region_id?: number;
    catch_date?: number;
    ball_id?: number;
    type_1?: number;
    type_2?: number;
  };

  location: {
    container_type: (typeof CONTAINER_TYPES)[number];
    container_id: number;
    capacity?: number;
  };

  progression: {
    level: number;
    xp?: number | null;
    friendship?: number | null;
    ability_id?: number | null;
    ability_name?: string | null;
    ability_slot?: number | null;
    ability_index_species?: number | null;
    held_item_id?: number | null;
    held_item_name?: string | null;
    held_item_display_name?: string | null;
  };

  species_data?: {
    gender_ratio?: number | null;
    catch_rate?: number | null;
  };

  battle?: {
    status: string | null;
    hp?: number;
  };

  stats: {
    ivs: {
      hp: number;
      atk: number;
      def: number;
      spa: number;
      spd: number;
      spe: number;
    };
    evs: {
      hp: number;
      atk: number;
      def: number;
      spa: number;
      spd: number;
      spe: number;
    };
    base?: {
      hp: number;
      atk: number;
      def: number;
      spa: number;
      spd: number;
      spe: number;
    };
  };

  moves: {
    moves: Array<{
      move_id?: number | null;
      pp?: number | null;
      pp_ups?: number | null;
    }>;
  };

  ability?: {
    id?: number | null;
    slot: number;
  };
};

// ============================================================================
// API Response Types
// ============================================================================

export type DumpEnvelope = {
  schema_version: number;
  captured_at_ms: number;
  source: {
    packet_class: string;
    container_id: number;
    container_type: (typeof import('@/utils/constants').CONTAINER_TYPES)[number];
    capacity?: number;
  };
  pokemon: PokeDumpMon[];
};

// ============================================================================
// External API Types (PokeAPI / Proxy)
// ============================================================================

export type PokeApiSpecies = {
  id: number;
  name: string;
  types: Array<(typeof import('@/utils/constants').POKEMON_TYPES)[number]>;
  sprites: {
    front_default: string | null;
    front_shiny: string | null;
    animated: string | null;
    animated_shiny: string | null;
  };
  stats: Array<{
    base_stat: number;
    effort: number;
    stat: {
      name: string;
      url: string;
    };
  }>;
  abilities: Array<{
    ability: {
      name: string;
      url: string;
    };
    is_hidden: boolean;
    slot: number;
  }>;
  height: number;
  weight: number;
  gender_rate: number;
  egg_groups?: string[];
  capture_rate?: number | null;
  hatch_counter?: number | null;
  growth_rate?: string | null;
};

export type PokeApiMove = {
  id: number;
  name: string;
  type: (typeof import('@/utils/constants').POKEMON_TYPES)[number] | null;
  power: number | null;
  accuracy: number | null;
  pp: number | null;
  damage_class: string | null;
  description: string | null;
  effect_chance?: number | null;
};

export type PokeApiAbility = {
  id: number;
  name: string;
  description?: string | null;
};
