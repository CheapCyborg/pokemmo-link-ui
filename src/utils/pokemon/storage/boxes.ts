import { BOX_IDENTIFIERS, BOX_NAMES } from '@/utils/constants';
import type { PokeDumpMon } from '@/types/api';
import type { BoxId } from '@/types/pokemon';

export function toBoxId(raw: string | null | undefined): BoxId {
  if (!raw) {
    return 'unknown';
  }

  if (raw === BOX_IDENTIFIERS.ACCOUNT_BOX) {
    return raw;
  }

  if (raw.startsWith(BOX_IDENTIFIERS.STANDARD_PREFIX)) {
    const n = Number.parseInt(raw.slice(BOX_IDENTIFIERS.STANDARD_PREFIX.length), 10);
    return Number.isFinite(n) ? (`${BOX_IDENTIFIERS.STANDARD_PREFIX}${n}` as BoxId) : 'unknown';
  }

  if (raw.startsWith(BOX_IDENTIFIERS.EXTRA_PREFIX)) {
    const n = Number.parseInt(raw.slice(BOX_IDENTIFIERS.EXTRA_PREFIX.length), 10);
    return Number.isFinite(n) ? (`${BOX_IDENTIFIERS.EXTRA_PREFIX}${n}` as BoxId) : 'unknown';
  }

  return 'unknown';
}

export function groupPokemonByBox(pokemon: PokeDumpMon[]): Map<BoxId, PokeDumpMon[]> {
  const boxMap = new Map<BoxId, PokeDumpMon[]>();

  for (const mon of pokemon) {
    const boxId = toBoxId(mon.box_id ?? undefined);
    const existing = boxMap.get(boxId);
    if (existing) {
      existing.push(mon);
    } else {
      boxMap.set(boxId, [mon]);
    }
  }

  return boxMap;
}

export function getSortedBoxIds(boxMap: Map<BoxId, unknown>): BoxId[] {
  const ids = Array.from(boxMap.keys());
  return sortBoxIds(ids);
}

export function sortBoxIds(ids: Iterable<BoxId>): BoxId[] {
  const unique = Array.from(new Set(ids));

  unique.sort((a, b) => {
    if (a === b) {
      return 0;
    }

    if (a === 'unknown') {
      return 1;
    }
    if (b === 'unknown') {
      return -1;
    }

    const aStandard = a.startsWith(BOX_IDENTIFIERS.STANDARD_PREFIX);
    const bStandard = b.startsWith(BOX_IDENTIFIERS.STANDARD_PREFIX);
    if (aStandard && bStandard) {
      const na = Number.parseInt(a.slice(BOX_IDENTIFIERS.STANDARD_PREFIX.length), 10) || 0;
      const nb = Number.parseInt(b.slice(BOX_IDENTIFIERS.STANDARD_PREFIX.length), 10) || 0;
      return na - nb;
    }
    if (aStandard) {
      return -1;
    }
    if (bStandard) {
      return 1;
    }

    if (a === BOX_IDENTIFIERS.ACCOUNT_BOX) {
      return -1;
    }
    if (b === BOX_IDENTIFIERS.ACCOUNT_BOX) {
      return 1;
    }

    const aExtra = a.startsWith(BOX_IDENTIFIERS.EXTRA_PREFIX);
    const bExtra = b.startsWith(BOX_IDENTIFIERS.EXTRA_PREFIX);
    if (aExtra && bExtra) {
      const na = Number.parseInt(a.slice(BOX_IDENTIFIERS.EXTRA_PREFIX.length), 10) || 0;
      const nb = Number.parseInt(b.slice(BOX_IDENTIFIERS.EXTRA_PREFIX.length), 10) || 0;
      return na - nb;
    }
    if (aExtra) {
      return -1;
    }
    if (bExtra) {
      return 1;
    }

    return a.localeCompare(b);
  });

  return unique;
}

export function getBoxDisplayName(boxId: BoxId): string {
  if (boxId === 'unknown') {
    return 'Unknown';
  }

  if (boxId === BOX_IDENTIFIERS.ACCOUNT_BOX) {
    return BOX_NAMES.ACCOUNT_BOX;
  }

  if (boxId.startsWith(BOX_IDENTIFIERS.STANDARD_PREFIX)) {
    const num = Number.parseInt(boxId.slice(BOX_IDENTIFIERS.STANDARD_PREFIX.length), 10);
    return `${BOX_NAMES.STANDARD_LABEL} ${Number.isFinite(num) ? num : ''}`.trim();
  }

  if (boxId.startsWith(BOX_IDENTIFIERS.EXTRA_PREFIX)) {
    const num = Number.parseInt(boxId.slice(BOX_IDENTIFIERS.EXTRA_PREFIX.length), 10);
    return `${BOX_NAMES.EXTRA_LABEL} ${Number.isFinite(num) ? num : ''}`.trim();
  }

  return 'Unknown';
}
