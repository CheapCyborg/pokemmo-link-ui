import { z } from 'zod';

// ============================================================================
// RAW EXTERNAL SCHEMAS (PokeAPI Responses)
// Used by the Proxy API to validate incoming data from PokeAPI
// ============================================================================

/**
 * Raw response from PokeAPI /pokemon/{id} endpoint
 */
export const RawPokeApiPokemonSchema = z.object({
  id: z.number(),
  name: z.string(),
  types: z.array(
    z.object({
      slot: z.number(),
      type: z.object({
        name: z.string(),
        url: z.string(),
      }),
    }),
  ),
  sprites: z.object({
    front_default: z.string().nullable(),
    front_shiny: z.string().nullable(),
    versions: z.object({
      'generation-v': z.object({
        'black-white': z.object({
          animated: z.object({
            front_default: z.string().nullable(),
            front_shiny: z.string().nullable(),
          }).optional(),
        }).optional(),
      }).optional(),
    }).optional(),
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
});

/**
 * Raw response from PokeAPI /pokemon-species/{id} endpoint
 */
export const RawPokeApiSpeciesSchema = z.object({
  id: z.number(),
  gender_rate: z.number(),
  capture_rate: z.number().optional(),
  hatch_counter: z.number().optional(),
  growth_rate: z.object({
    name: z.string(),
    url: z.string(),
  }).optional(),
  egg_groups: z.array(
    z.object({
      name: z.string(),
      url: z.string(),
    }),
  ).optional(),
  varieties: z.array(
    z.object({
      is_default: z.boolean(),
      pokemon: z.object({
        name: z.string(),
        url: z.string(),
      }),
    }),
  ).optional(),
});

/**
 * Raw response from PokeAPI /move/{id} endpoint
 */
export const RawPokeApiMoveSchema = z.object({
  id: z.number(),
  name: z.string(),
  accuracy: z.number().nullable(),
  effect_chance: z.number().nullable(),
  pp: z.number().nullable(),
  power: z.number().nullable(),
  damage_class: z.object({ name: z.string() }).nullable(),
  type: z.object({ name: z.string() }),
  flavor_text_entries: z.array(z.object({
    flavor_text: z.string(),
    language: z.object({ name: z.string() }),
  })).optional(),
});

/**
 * Raw response from PokeAPI /ability/{id} endpoint
 */
export const RawPokeApiAbilitySchema = z.object({
  id: z.number(),
  name: z.string(),
  effect_entries: z.array(z.object({
    effect: z.string(),
    language: z.object({ name: z.string() }),
  })),
});
