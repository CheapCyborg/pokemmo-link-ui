// /utils/pokemon/enrichment/transformer.ts
import type {
  DamageClass,
  EggGroup,
  Gender,
  GrowthRate,
  Nature,
  StatusCondition,
} from '@/utils/constants';
import { HP_COLOR_CLASSES } from '@/utils/styles';
import type { HpColor, HpColorClass } from '@/utils/styles';

import { CONFIG, EGG_GROUPS, GROWTH_RATES, NATURE_EFFECTS } from '@/utils/constants';
import {
  getAvailableRegions,
  getCatchRate,
  getItem,
  getItemName,
  getLocationData,
  getMonsterAbilities,
  getMonsterBST,
  getMonsterByName,
  getMonsterEvolutions,
  getMonsterHeldItems,
  getMonsterLocations,
  getMonsterMoves,
  getMonsterRegions,
  getMonsterTiers,
  getMonsterYields,
  getMove as getPokemmoMove,
  getRegionalDexNumbers,
  isMonsterObtainable,
} from '@/utils/game-data';

import type {
  PokeApiAbility,
  PokeApiMove,
  PokeApiSpecies,
  PokeDumpMon,
} from '@/types/api';

import type {
  EnrichedMove,
  EnrichedPokemon,
  PokemonAbility,
  PokemonInstanceData,
  PokemonSpeciesData,
  StatBlock,
} from '@/types/pokemon';

export const toTitleCase = (s: string): string =>
  (s || '')
    .replace(/(^|[\s\-_])\w/g, m => m.toUpperCase())
    .replace(/[-_]/g, ' ');

export const calculateStat = (
  base: number,
  iv: number,
  ev: number,
  level: number,
  natureName: Nature,
  statName: keyof StatBlock,
): number => {
  if (statName === 'hp') {
    if (base === 1) {
      return 1;
    }
    return Math.floor(((2 * base + iv + Math.floor(ev / 4)) * level) / 100) + level + 10;
  }

  const effect = NATURE_EFFECTS[natureName];
  let multiplier = 1.0;
  if (effect) {
    if (effect.boost === statName) {
      multiplier = 1.1;
    } else if (effect.reduce === statName) {
      multiplier = 0.9;
    }
  }

  const raw = Math.floor(((2 * base + iv + Math.floor(ev / 4)) * level) / 100) + 5;
  return Math.floor(raw * multiplier);
};

export const getSpriteUrl = (speciesId: number, isShiny: boolean = false): string => {
  const shinyPath = isShiny ? 'shiny/' : '';
  if (speciesId <= 649) {
    return `${CONFIG.sprites.baseUrl}/${CONFIG.sprites.paths.animated}/${shinyPath}${speciesId}.gif`;
  }
  return `${CONFIG.sprites.baseUrl}/${shinyPath}${speciesId}.png`;
};

/**
 * Determine which PokeAPI identifier to fetch for a Pokémon dump record.
 * - pokeapi_override wins if provided
 * - form_id uses a stable custom slug for your backend mapping
 * - otherwise use pokedex_id
 */
export function getPokeApiSlug(p: PokeDumpMon): string {
  const override = p.pokeapi_override ? String(p.pokeapi_override).trim() : '';
  if (override.length > 0) {
    return override;
  }

  const formId = p.identity.form_id;
  if (typeof formId === 'number' && formId > 0) {
    return `id-${p.identity.species_id}-form-${formId}`;
  }

  return String(p.identity.species_id);
}

function toEggGroups(raw: string[] | undefined): EggGroup[] {
  if (!raw) {
    return [];
  }
  const allowed = new Set<string>(EGG_GROUPS as readonly string[]);
  return raw.filter((g): g is EggGroup => allowed.has(g));
}

function toGrowthRate(raw: string | null | undefined): GrowthRate | null {
  if (!raw) {
    return null;
  }
  const allowed = new Set<string>(GROWTH_RATES as readonly string[]);
  return allowed.has(raw) ? (raw as GrowthRate) : null;
}

function statFromArray(
  stats: PokeApiSpecies['stats'],
  statName: string,
): number {
  const found = stats.find(s => s.stat.name === statName);
  return found?.base_stat ?? 0;
}

function mapBaseStats(api: PokeApiSpecies): StatBlock {
  return {
    hp: statFromArray(api.stats, 'hp'),
    atk: statFromArray(api.stats, 'attack'),
    def: statFromArray(api.stats, 'defense'),
    spa: statFromArray(api.stats, 'special-attack'),
    spd: statFromArray(api.stats, 'special-defense'),
    spe: statFromArray(api.stats, 'speed'),
  };
}

function hpColorFromPercent(hpPercent: number): { hpColor: HpColor; hpColorClass: HpColorClass } {
  const hpColor: HpColor
    = hpPercent > 50
      ? 'green'
      : hpPercent > 20
        ? 'yellow'
        : 'red';

  const hpColorClass = HP_COLOR_CLASSES[hpColor];

  return { hpColor, hpColorClass };
}

function resolveGender(
  rawGender: string | undefined | null,
  genderRate: number,
  personalityValue: number | undefined,
): Gender | null {
  const normalized = rawGender?.toLowerCase();

  // If we have a valid explicit gender, use it
  if (normalized === 'male' || normalized === 'female' || normalized === 'genderless') {
    return normalized as Gender;
  }

  // If gender is "neutral" or missing, try to calculate
  if (genderRate === -1) {
    return 'genderless';
  }
  if (genderRate === 0) {
    return 'male';
  }
  if (genderRate === 8) {
    return 'female';
  }

  if (personalityValue !== undefined) {
    // PokeAPI gender_rate is in 8ths of being female
    // Thresholds for female (Gen 3-5 values):
    const thresholds: Record<number, number> = {
      1: 30, // 12.5%
      2: 63, // 25%
      3: 95, // 37.5%
      4: 126, // 50%
      5: 159, // 62.5%
      6: 190, // 75%
      7: 223, // 87.5%
    };

    const threshold = thresholds[genderRate];
    if (threshold !== undefined) {
      const byte = personalityValue & 0xFF;
      return byte <= threshold ? 'female' : 'male';
    }
  }

  return null;
}

export const enrichPokemon = (
  pokemon: Partial<PokeDumpMon> & {
    identity: Pick<PokeDumpMon['identity'], 'species_id'> & Partial<PokeDumpMon['identity']>;
  },
  apiData: PokeApiSpecies | undefined,
  moveCache: Record<number, PokeApiMove>,
  abilityCache: Record<number, PokeApiAbility> | null,
  _ownerId: string | undefined,

): EnrichedPokemon => {
  if (!apiData) {
    const fallback: PokemonSpeciesData = {
      pokedexId: pokemon.identity.species_id,
      name: `species-${pokemon.identity.species_id}`,
      displayName: `Species ${pokemon.identity.species_id}`,
      types: [],
      baseStats: { hp: 0, atk: 0, def: 0, spa: 0, spd: 0, spe: 0 },
      height: 0,
      weight: 0,
      genderRate: -1,
      captureRate: null,
      hatchCounter: null,
      eggGroups: [],
      growthRate: null,
      abilities: [],
      sprite: '',
      sprites: { front_default: null, front_shiny: null, animated: null, animated_shiny: null },
    };
    return { species: fallback };
  }

  const baseStats = mapBaseStats(apiData);

  const speciesAbilities: PokemonAbility[] = apiData.abilities.map((a): PokemonAbility => {
    const parts = a.ability.url.split('/').filter(Boolean);
    const id = Number.parseInt(parts[parts.length - 1] || '0', 10);

    return {
      id,
      name: a.ability.name,
      isHidden: a.is_hidden,
      slot: a.slot,
      description: abilityCache?.[id]?.description ?? null,
    };
  });

  // Enrich with PokeMMO location data (legacy - use name, not ID)
  const locationData = getLocationData(apiData.name);
  const catchRateInfo = getCatchRate(apiData.name);
  const availableRegions = getAvailableRegions(apiData.name);

  // Enrich with comprehensive PokeMMO monsters.json data
  const monsterData = getMonsterByName(apiData.name);
  const pokemmoLocations = monsterData ? getMonsterLocations(apiData.id) : null;
  const pokemmoAbilities = monsterData ? getMonsterAbilities(apiData.id) : null;
  const pokemmoEvolutions = monsterData ? getMonsterEvolutions(apiData.id) : null;
  const pokemmoMoves = monsterData ? getMonsterMoves(apiData.id) : null;
  const pokemmoYields = monsterData ? getMonsterYields(apiData.id) : null;
  const pokemmoTiers = monsterData ? getMonsterTiers(apiData.id) : null;
  const pokemmoHeldItems = monsterData ? getMonsterHeldItems(apiData.id) : null;
  const pokemmoRegions = monsterData ? getMonsterRegions(apiData.id) : null;
  const pokemmoBST = monsterData ? getMonsterBST(apiData.id) : null;
  const pokemmoObtainable = monsterData ? isMonsterObtainable(apiData.id) : undefined;

  // Enrich with regional Pokedex numbers
  const pokemmoDexNumbers = getRegionalDexNumbers(apiData.id);

  const species: PokemonSpeciesData = {
    pokedexId: apiData.id,
    name: apiData.name,
    displayName: toTitleCase(apiData.name),
    types: apiData.types,
    baseStats,
    height: apiData.height,
    weight: apiData.weight,
    genderRate: apiData.gender_rate,
    captureRate: apiData.capture_rate ?? null,
    hatchCounter: apiData.hatch_counter ?? null,
    eggGroups: toEggGroups(apiData.egg_groups),
    growthRate: toGrowthRate(apiData.growth_rate),
    abilities: speciesAbilities,
    sprite: apiData.sprites.front_default || getSpriteUrl(apiData.id, false),
    sprites: apiData.sprites,
    // Legacy PokeMMO location data (deprecated, use pokemmo_locations)
    spawn_locations: locationData?.locations,
    catch_rate_info: catchRateInfo ?? undefined,
    available_regions: availableRegions.length > 0 ? availableRegions : undefined,
    // Comprehensive PokeMMO monsters.json data
    pokemmo_locations: pokemmoLocations ?? undefined,
    pokemmo_abilities: pokemmoAbilities ?? undefined,
    pokemmo_evolutions: pokemmoEvolutions ?? undefined,
    pokemmo_moves: pokemmoMoves ?? undefined,
    pokemmo_ev_yields: pokemmoYields ?? undefined,
    pokemmo_tiers: pokemmoTiers ?? undefined,
    pokemmo_held_items: pokemmoHeldItems ?? undefined,
    pokemmo_exp_type: monsterData?.exp_type,
    pokemmo_dex_numbers:
      pokemmoDexNumbers && Object.keys(pokemmoDexNumbers).length > 0
        ? pokemmoDexNumbers
        : undefined,
    pokemmo_obtainable: pokemmoObtainable,
    pokemmo_regions: pokemmoRegions ?? undefined,
    pokemmo_bst: pokemmoBST ?? undefined,
  };

  if (!pokemon.stats || !pokemon.progression) {
    return { species };
  }

  const level = pokemon.progression.level || 1;
  const nature = (pokemon.identity.nature ?? 'Hardy') as Nature;

  const calcStats: StatBlock = {
    hp: calculateStat(baseStats.hp, pokemon.stats.ivs.hp, pokemon.stats.evs.hp, level, nature, 'hp'),
    atk: calculateStat(baseStats.atk, pokemon.stats.ivs.atk, pokemon.stats.evs.atk, level, nature, 'atk'),
    def: calculateStat(baseStats.def, pokemon.stats.ivs.def, pokemon.stats.evs.def, level, nature, 'def'),
    spa: calculateStat(baseStats.spa, pokemon.stats.ivs.spa, pokemon.stats.evs.spa, level, nature, 'spa'),
    spd: calculateStat(baseStats.spd, pokemon.stats.ivs.spd, pokemon.stats.evs.spd, level, nature, 'spd'),
    spe: calculateStat(baseStats.spe, pokemon.stats.ivs.spe, pokemon.stats.evs.spe, level, nature, 'spe'),
  };

  const maxHp = calcStats.hp;
  const hp = pokemon.battle?.hp ?? maxHp;

  const perfectIvCount = Object.values(pokemon.stats.ivs).filter(iv => iv === 31).length;
  const totalIvSum = Object.values(pokemon.stats.ivs).reduce((sum: number, iv: number) => sum + iv, 0);
  const totalEvSum = Object.values(pokemon.stats.evs).reduce((sum: number, ev: number) => sum + ev, 0);

  const hpPercent = maxHp > 0 ? Math.max(0, Math.min(100, Math.round((hp / maxHp) * 100))) : 0;
  const { hpColor, hpColorClass } = hpColorFromPercent(hpPercent);

  // Active ability best-effort
  const abilityName = pokemon.progression.ability_name ?? null;
  const abilitySlot = pokemon.progression.ability_slot ?? null;
  const abilityId = pokemon.progression.ability_id ?? pokemon.ability?.id ?? null;

  let activeAbility: PokemonAbility | null = speciesAbilities[0] ?? null;

  if (abilityId != null && abilityId !== 0) {
    activeAbility = speciesAbilities.find(a => a.id === abilityId) ?? activeAbility;
  } else if (abilityName) {
    activeAbility = speciesAbilities.find(a => a.name === abilityName) ?? activeAbility;
  } else if (abilitySlot != null) {
    // PokeMMO uses 0-based slots (0, 1, 2), PokeAPI uses 1-based (1, 2, 3)
    // Try exact match first, then +1
    activeAbility = speciesAbilities.find(a => a.slot === abilitySlot)
      ?? speciesAbilities.find(a => a.slot === abilitySlot + 1)
      ?? activeAbility;
  }

  const isShiny = pokemon.identity.is_shiny ?? false;
  const currentStaticUrl = isShiny
    ? apiData.sprites.front_shiny || getSpriteUrl(pokemon.identity.species_id, true)
    : apiData.sprites.front_default || getSpriteUrl(pokemon.identity.species_id, false);

  const currentAnimatedUrl = isShiny ? apiData.sprites.animated_shiny : apiData.sprites.animated;
  const preferredSprite = currentAnimatedUrl || currentStaticUrl;
  const cryUrl = `https://raw.githubusercontent.com/PokeAPI/cries/main/cries/pokemon/latest/${pokemon.identity.species_id}.ogg`;

  const nickname = pokemon.identity.nickname?.trim() ?? null;
  const hasNickname = Boolean(nickname && !nickname.startsWith('Species '));
  const displayName = hasNickname ? (nickname as string) : species.displayName;

  const rawMoves = pokemon.moves?.moves ?? [];
  const moves: EnrichedMove[] = rawMoves
    .map((m): EnrichedMove | null => {
      const moveId = m.move_id;
      if (moveId == null) {
        return null;
      }

      // Use PokeMMO moves as base (always available, game-accurate)
      const pokemmoMove = getPokemmoMove(moveId);
      if (!pokemmoMove) {
        return null;
      }

      // Supplement with PokeAPI for additional details (description, effect chance)
      const cached = moveCache?.[moveId];

      return {
        id: pokemmoMove.id,
        name: pokemmoMove.name,
        displayName: toTitleCase(pokemmoMove.name),
        description: cached?.description ?? '', // PokeAPI adds description
        type: pokemmoMove.type.toLowerCase() as any, // PokeMMO uses uppercase types
        power: pokemmoMove.power,
        accuracy: pokemmoMove.accuracy,
        pp: pokemmoMove.pp,
        damageClass: pokemmoMove.damageClass.toLowerCase() as DamageClass,
        effectChance: cached?.effect_chance ?? null, // PokeAPI adds effect chance
      };
    })
    .filter((m): m is EnrichedMove => m !== null);

  const instance: PokemonInstanceData = {
    uuid: pokemon.identity.uuid ? String(pokemon.identity.uuid) : '',

    // Identity
    nickname,
    ot_name: pokemon.identity.ot_name ?? null,
    gender: resolveGender(
      pokemon.identity.gender,
      apiData.gender_rate,
      pokemon.identity.personality_value,
    ),
    nature: (pokemon.identity.nature ?? null) as Nature | null,

    // Flags
    is_shiny: isShiny,
    is_alpha: pokemon.identity.is_alpha ?? false,
    is_gift: pokemon.identity.is_gift ?? false,

    // Capture
    catch_date: pokemon.identity.catch_date ?? null,
    ball_id: pokemon.identity.ball_id ?? null,
    ball_name: pokemon.identity.ball_id ? (getItemName(pokemon.identity.ball_id) ?? null) : null,
    region_id: pokemon.identity.region_id ?? null,

    location: {
      container_type: pokemon.location?.container_type ?? ('unknown' as any),
      container_id: pokemon.location?.container_id ?? 0,
      capacity: pokemon.location?.capacity,
      box_id: pokemon.box_id ?? null,
      box_slot: pokemon.box_slot ?? null,
      slot: pokemon.slot ?? null,
    },

    // Progression
    level,
    xp: pokemon.progression.xp ?? 0,
    friendship: pokemon.progression.friendship ?? null,
    held_item: {
      id: pokemon.progression.held_item_id ?? null,
      name:
        pokemon.progression.held_item_id && pokemon.progression.held_item_id > 0
          ? getItemName(pokemon.progression.held_item_id)
          : null,
      displayName:
        pokemon.progression.held_item_id && pokemon.progression.held_item_id > 0
          ? getItemName(pokemon.progression.held_item_id)
          : null,
      description:
        pokemon.progression.held_item_id && pokemon.progression.held_item_id > 0
          ? (getItem(pokemon.progression.held_item_id)?.description ?? null)
          : null,
      sprite: null,
    },

    // Battle Stats
    status: (pokemon.battle?.status ?? null) as StatusCondition | null,
    hp: {
      current: hp,
      max: maxHp,
      percent: hpPercent,
      color: hpColor,
      colorClass: hpColorClass,
    },

    stats: {
      ivs: pokemon.stats.ivs,
      evs: pokemon.stats.evs,
      total: calcStats,
    },

    iv_perfection: {
      perfect_count: perfectIvCount,
      total_sum: totalIvSum,
      percent: Math.round((totalIvSum / (31 * 6)) * 100),
    },

    ev_total: totalEvSum,

    visuals: {
      preferred: preferredSprite,
      static: currentStaticUrl,
      animated: currentAnimatedUrl,
      cry: cryUrl,
    },

    ability: activeAbility,
    moves,
    displayName,
  };

  return { species, instance };
};
