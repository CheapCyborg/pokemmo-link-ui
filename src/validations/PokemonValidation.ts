// /validations/PokemonValidation.ts
/**
 * Zod validation schemas for Pokemon data structures
 *
 * **Schema Hierarchy:**
 * - `PokemonObjectSchema`: Individual Pokemon in dump (agent Schema v2)
 * - `DumpEnvelopeSchema`: Complete dump file structure (top-level)
 * - `PokeApiSpeciesSchema`: Transformed PokeAPI pokemon/species data (DTOs)
 * - `PokeApiMoveSchema`: Transformed PokeAPI move data (DTOs)
 * - `PokeApiAbilitySchema`: Transformed PokeAPI ability data (DTOs)
 *
 * **File Structure:**
 * - `src/types/pokemon/agent.ts`: Types for Agent data (DumpEnvelope, PokeDumpMon)
 * - `src/types/pokemon/external.ts`: Types for Raw PokeAPI responses
 * - `src/types/pokemon/api-dtos.ts`: Types for Transformed DTOs (PokeApiSpecies, etc.)
 *
 * **Data Flow:**
 * ```
 * Agent (Kotlin)
 *   └─> DumpEnvelope (Schema v2)
 *       └─> POST /api/ingest
 *           └─> Validate with DumpEnvelopeSchema
 *               └─> Write to data/dump-{type}.json
 *
 * Next.js Client
 *   └─> usePokemonData("party")
 *       └─> GET /api/state?source=party
 *           └─> Read data/dump-party.json
 *               └─> Validate with DumpEnvelopeSchema
 *                   └─> Return DumpEnvelope
 *                       └─> useEnrichPokemon(dump.pokemon)
 *                           └─> Batch fetch PokeAPI data
 *                               ├─> Species (PokeApiSpeciesSchema)
 *                               ├─> Moves (PokeApiMoveSchema)
 *                               └─> Abilities (PokeApiAbilitySchema)
 *                           └─> Return EnrichedPokemon[]
 * ```
 *
 * **Usage:**
 * ```ts
 * import { DumpEnvelopeSchema, PokemonObjectSchema } from '@/validations/PokemonValidation';
 *
 * // Validate complete dump
 * const result = DumpEnvelopeSchema.safeParse(dumpData);
 *
 * // Validate single Pokemon
 * const pokemon = PokemonObjectSchema.parse(pokemonData);
 * ```
 */
import { CONTAINER_TYPES, NATURE_NAMES, POKEMON_TYPES } from '@/utils/constants';
import { z } from 'zod';

// ============================================================================
// Agent dump schema
// ============================================================================

/**
 * Schema for individual Pokemon object in dumps
 * Matches the structure from the agent's Schema v2 output
 */
export const PokemonObjectSchema = z.object({
  slot: z.number().optional(),
  box_id: z.string().nullable().optional(),
  box_slot: z.number().nullable().optional(),
  pokeapi_override: z.string().nullable().optional(),

  identity: z.object({
    uuid: z.number().optional(),
    species_id: z.number(),
    form_id: z.number().optional(),
    personality_value: z.number().optional(),
    nickname: z.string().nullable().optional(),
    ot_name: z.string().nullable().optional(),
    is_shiny: z.boolean().optional(),
    is_alpha: z.boolean().optional(),
    is_gift: z.boolean().optional(),
    gender: z.string().nullable().optional(),
    nature: z.enum(NATURE_NAMES).or(z.string()).nullable().optional(),
    region_id: z.number().optional(),
    catch_date: z.number().optional(),
    ball_id: z.number().optional(),
    type_1: z.number().optional(),
    type_2: z.number().optional(),
  }),

  location: z.object({
    container_type: z.enum(CONTAINER_TYPES),
    container_id: z.number(),
    capacity: z.number().optional(),
  }),

  progression: z.object({
    level: z.number(),
    xp: z.number().nullable().optional(),
    friendship: z.number().nullable().optional(), // Happiness/friendship value (0-255)
    ability_name: z.string().nullable().optional(),
    ability_slot: z.number().nullable().optional(),
    ability_index_species: z.number().nullable().optional(), // NEW: II field (1-based ability index from species data)
    held_item_id: z.number().nullable().optional(),
    held_item_name: z.string().nullable().optional(),
    held_item_display_name: z.string().nullable().optional(),
  }),

  species_data: z.object({
    gender_ratio: z.number().nullable().optional(), // NEW: V2 field (127=50/50, 255=genderless, 0=all male, 254=all female)
    catch_rate: z.number().nullable().optional(), // NEW: C20 field (species catch rate)
  }).optional(),

  battle: z
    .object({
      status: z.string().nullable(),
      hp: z.number().optional(),
    })
    .optional(),

  stats: z.object({
    ivs: z.object({
      hp: z.number(),
      atk: z.number(),
      def: z.number(),
      spa: z.number(),
      spd: z.number(),
      spe: z.number(),
    }),
    evs: z.object({
      hp: z.number(),
      atk: z.number(),
      def: z.number(),
      spa: z.number(),
      spd: z.number(),
      spe: z.number(),
    }),
    base: z
      .object({
        hp: z.number(),
        atk: z.number(),
        def: z.number(),
        spa: z.number(),
        spd: z.number(),
        spe: z.number(),
      })
      .optional(),
  }),

  moves: z
    .object({
      moves: z.array(
        z.object({
          move_id: z.number().nullable().optional(),
          pp: z.number().nullable().optional(),
          pp_ups: z.number().nullable().optional(),
        }),
      ),
    })
    .optional(),

  ability: z
    .object({
      id: z.number().nullable().optional(),
      slot: z.number(),
    })
    .optional(),
});

/**
 * Schema for the complete dump envelope structure
 * This is the top-level structure written by the agent
 */
export const DumpEnvelopeSchema = z.object({
  schema_version: z.number(),
  captured_at_ms: z.number(),
  source: z.object({
    packet_class: z.string(),
    container_id: z.number(),
    container_type: z.enum(CONTAINER_TYPES),
    capacity: z.number().optional(),
  }),
  pokemon: z.array(PokemonObjectSchema),
});

// ============================================================================
// 2. CLIENT API SCHEMAS (Transformed Responses)
// ============================================================================

/**
 * Schema for PokeAPI pokemon/species endpoint response
 * Combines data from both `/pokemon/{id}` and `/pokemon-species/{id}` endpoints
 */
export const PokeApiSpeciesSchema = z.object({
  id: z.number(),
  name: z.string(),

  // pokemon endpoint
  types: z.array(z.enum(POKEMON_TYPES)),
  sprites: z.object({
    front_default: z.string().nullable(),
    front_shiny: z.string().nullable(),
    animated: z.string().nullable(),
    animated_shiny: z.string().nullable(),
  }),
  stats: z.array(
    z.object({
      base_stat: z.number(),
      effort: z.number(),
      stat: z.object({
        name: z.string(),
        url: z.string(),
      }),
    }),
  ),
  abilities: z.array(
    z.object({
      ability: z.object({
        name: z.string(),
        url: z.string(),
      }),
      is_hidden: z.boolean(),
      slot: z.number(),
    }),
  ),
  height: z.number(),
  weight: z.number(),

  // species endpoint extras
  gender_rate: z.number(),
  egg_groups: z.array(z.string()).optional(),
  capture_rate: z.number().nullable().optional(),
  hatch_counter: z.number().nullable().optional(),
  growth_rate: z.string().nullable().optional(),
});

/**
 * Schema for PokeAPI move endpoint response
 * Used for move details (type, power, accuracy, PP, etc.)
 */
export const PokeApiMoveSchema = z.object({
  id: z.number(),
  name: z.string(),
  type: z.enum(POKEMON_TYPES).nullable(),
  power: z.number().nullable(),
  accuracy: z.number().nullable(),
  pp: z.number().nullable(),
  damage_class: z.string().nullable(),
  description: z.string().nullable(),
  effect_chance: z.number().nullable().optional(),
});

/**
 * Schema for PokeAPI ability endpoint response
 * Used for ability details (name, description)
 */
export const PokeApiAbilitySchema = z.object({
  id: z.number(),
  name: z.string(),
  description: z.string().nullable(),
});
