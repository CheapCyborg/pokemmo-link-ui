import type { PokeApiAbility, PokeApiMove, PokeApiSpecies } from '@/types/api';
import type { PokemonType } from '@/utils/constants';
import { CONFIG, POKEMON_TYPES } from '@/utils/constants';
import { RawPokeApiPokemonSchema, RawPokeApiSpeciesSchema } from '@/validations/ExternalPokemonValidation';
import { PokeApiMoveSchema, PokeApiSpeciesSchema } from '@/validations/PokemonValidation';

const revalidate = 60 * 60 * 24; // 24h

export async function fetchPokemonSpecies(slugOrId: string | number): Promise<PokeApiSpecies> {
  let slug = String(slugOrId);

  // Decode if it was passed from a URL param
  slug = decodeURIComponent(slug);

  // 1. Handle "id-123-form-1" pattern
  if (slug.startsWith('id-')) {
    try {
      const parts = slug.split('-');
      const speciesId = parts[1];
      const formIndexStr = parts[3];

      if (!formIndexStr) {
        throw new Error('Invalid form pattern');
      }
      const formIndex = Number.parseInt(formIndexStr, 10);

      if (Number.isNaN(formIndex)) {
        throw new TypeError(`Invalid form index: "${formIndexStr}"`);
      }

      const speciesRes = await fetch(`${CONFIG.api.pokeapiUrl}/pokemon-species/${speciesId}`, { next: { revalidate } });

      if (speciesRes.ok) {
        const rawSpeciesData = await speciesRes.json();
        const speciesData = RawPokeApiSpeciesSchema.parse(rawSpeciesData);
        const variety = speciesData.varieties?.[formIndex];

        if (variety?.pokemon?.name) {
          slug = variety.pokemon.name;
        } else {
          slug = speciesId || slug;
        }
      } else {
        slug = speciesId || slug;
      }
    } catch (e) {
      console.error('Failed to resolve form slug', { error: e });
      const parts = slug.split('-');
      if (parts[1]) {
        slug = parts[1];
      }
    }
  }

  // 2. Fetch Pokemon Data
  const res = await fetch(`${CONFIG.api.pokeapiUrl}/pokemon/${slug}`, {
    next: { revalidate },
  });

  if (!res.ok) {
    throw new Error(`Pokemon not found: ${slug}`);
  }

  const rawJson = await res.json();
  const json = RawPokeApiPokemonSchema.parse(rawJson);

  // 3. Fetch species data for gender_rate and growth_rate
  let genderRate = -1;
  let growthRate: string | undefined;
  let captureRate: number | undefined;
  let hatchCounter: number | undefined;
  let eggGroups: string[] | undefined;

  try {
    const speciesRes = await fetch(`${CONFIG.api.pokeapiUrl}/pokemon-species/${json.id}`, { next: { revalidate } });
    if (speciesRes.ok) {
      const rawSpeciesData = await speciesRes.json();
      const speciesData = RawPokeApiSpeciesSchema.parse(rawSpeciesData);

      genderRate = speciesData.gender_rate ?? -1;
      growthRate = speciesData.growth_rate?.name;
      captureRate = speciesData.capture_rate;
      hatchCounter = speciesData.hatch_counter;
      eggGroups = speciesData.egg_groups?.map(g => g.name);
    }
  } catch (e) {
    console.error('Failed to fetch species data', { error: e });
  }

  const statsArray = [];
  for (const s of json.stats ?? []) {
    const key = s.stat?.name;
    if (key) {
      statsArray.push({
        base_stat: s.base_stat,
        effort: s.effort,
        stat: { name: key, url: s.stat.url },
      });
    }
  }

  const types = (json.types ?? [])
    .map(t => t.type?.name)
    .filter((x): x is string => Boolean(x))
    .filter((typeName: string): typeName is PokemonType => POKEMON_TYPES.includes(typeName as PokemonType));

  const response: PokeApiSpecies = {
    id: json.id,
    name: json.name,
    sprites: {
      front_default: json.sprites?.front_default ?? null,
      front_shiny: json.sprites?.front_shiny ?? null,
      animated: json.sprites?.versions?.['generation-v']?.['black-white']?.animated?.front_default ?? null,
      animated_shiny: json.sprites?.versions?.['generation-v']?.['black-white']?.animated?.front_shiny ?? null,
    },
    stats: statsArray,
    types,
    abilities: json.abilities ?? [],
    gender_rate: genderRate,
    growth_rate: growthRate,
    height: json.height,
    weight: json.weight,
    capture_rate: captureRate,
    hatch_counter: hatchCounter,
    egg_groups: eggGroups,
  };

  return PokeApiSpeciesSchema.parse(response);
}

export async function fetchMove(id: string | number): Promise<PokeApiMove> {
  const res = await fetch(`${CONFIG.api.pokeapiUrl}/move/${id}`, {
    next: { revalidate },
  });

  if (!res.ok) {
    throw new Error(`Move not found: ${id}`);
  }

  const json = await res.json() as any;

  const description
    = json.flavor_text_entries?.find((entry: any) => entry.language.name === 'en')?.flavor_text?.replace(/\n/g, ' ') ?? null;

  const typeName = json.type?.name ?? null;
  const validType: PokemonType | null
    = typeName && POKEMON_TYPES.includes(typeName as PokemonType) ? (typeName as PokemonType) : null;

  const response: PokeApiMove = {
    id: json.id,
    name: json.name,
    accuracy: json.accuracy ?? null,
    power: json.power ?? null,
    pp: json.pp ?? null,
    type: validType,
    damage_class: json.damage_class?.name ?? null,
    description,
    effect_chance: json.effect_chance ?? null,
  };

  return PokeApiMoveSchema.parse(response);
}

export async function fetchAbility(id: string | number): Promise<PokeApiAbility> {
  const res = await fetch(`${CONFIG.api.pokeapiUrl}/ability/${id}`, {
    next: { revalidate },
  });

  if (!res.ok) {
    throw new Error(`Ability not found: ${id}`);
  }

  const json = await res.json() as any;

  const description
    = json.flavor_text_entries?.find((entry: any) => entry.language.name === 'en')?.flavor_text?.replace(/\n/g, ' ') ?? null;

  const response: PokeApiAbility = {
    id: json.id,
    name: json.name,
    description,
  };

  return response;
}

export async function fetchBatch<T>(
  ids: (string | number)[],
  fetcher: (id: string | number) => Promise<T>,
  concurrency = 10,
): Promise<Record<string, T>> {
  const results: Record<string, T> = {};

  for (let i = 0; i < ids.length; i += concurrency) {
    const chunk = ids.slice(i, i + concurrency);
    const promises = chunk.map(async (id) => {
      try {
        const result = await fetcher(id);
        results[String(id)] = result;
      } catch (e) {
        console.log(`Failed to fetch batch item ${id}`, { error: e });
      }
    });
    await Promise.all(promises);
  }

  return results;
}
