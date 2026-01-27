import { CONFIG } from './config';

// ============================================================================
// POKEMMO SPECIFIC MAPPINGS
// ============================================================================

export const CONTAINER_TYPES = [
  'party',
  'daycare',
  'pc_boxes',
  'pc_box',
  'account_box',
  'pc_box_extra',
] as const;
export type ContainerType = (typeof CONTAINER_TYPES)[number];

/**
 * Dashboard tabs - simplified container types used in UI
 * Maps to 'party', 'daycare', and 'pc' (which encompasses all PC box types)
 */
export const DASHBOARD_TABS = ['party', 'daycare', 'pc'] as const;
export type DashboardTab = (typeof DASHBOARD_TABS)[number];

/**
 * Card context types - where a Pokemon card is being displayed
 * Same as dashboard tabs for consistency
 */
export const CARD_CONTEXTS = DASHBOARD_TABS;
export type CardContext = DashboardTab;

// ============================================================================
// BOX & STORAGE CONSTRAINTS
// ============================================================================

/**
 * Valid box slot range (1-indexed for PC boxes)
 * @deprecated Phase 1: Exported but not yet used. Reserved for Phase 2+ validation
 */
export const BOX_SLOT_MIN = 1;
/**
 * @deprecated Phase 1: Exported but not yet used. Reserved for Phase 2+ validation
 */
export const BOX_SLOT_MAX = CONFIG.containers.pc.slotsPerBox;

/**
 * Party size constraints
 * @deprecated Phase 1: Exported but not yet used. Reserved for Phase 2+ validation
 */
export const PARTY_SIZE_MAX = CONFIG.containers.party.capacity;

/**
 * Daycare slot constraints
 * @deprecated Phase 1: Exported but not yet used. Reserved for Phase 2+ validation
 */
export const DAYCARE_SLOTS_MAX = CONFIG.containers.daycare.capacity;

// ============================================================================
// BOX CONSTANTS
// ============================================================================

export const BOX_IDENTIFIERS = {
  STANDARD_PREFIX: 'box_',
  EXTRA_PREFIX: 'extra_box_',
  ACCOUNT_BOX: 'account_box',
} as const;

export const BOX_NAMES = {
  ACCOUNT_BOX: 'Account Box',
  STANDARD_LABEL: 'Box',
  EXTRA_LABEL: 'Extra Box',
} as const;

export const PC_BOX_IDS = {
  STANDARD: (num: number) => `${BOX_IDENTIFIERS.STANDARD_PREFIX}${num}` as const,
  ACCOUNT: BOX_IDENTIFIERS.ACCOUNT_BOX,
  EXTRA: (num: number) => `${BOX_IDENTIFIERS.EXTRA_PREFIX}${num}` as const,
} as const;

/**
 * Container ID mapping for API responses
 * @deprecated Phase 1: Exported but not yet used. Reserved for Phase 2+ when parsing raw container IDs from server
 */
export const CONTAINER_IDS = {
  PARTY_IDS: [1, 2],
  DAYCARE_ID: 3,
  PC_BOX_START: 100,
} as const;

// ============================================================================
// DAYCARE REGIONS
// ============================================================================

export const DAYCARE_REGIONS = [
  { id: 'kanto', name: 'Kanto', slots: [0, 3] },
  { id: 'hoenn', name: 'Hoenn', slots: [4, 9] },
  { id: 'sinnoh', name: 'Sinnoh', slots: [10, 19] },
  { id: 'unova', name: 'Unova', slots: [20, 25] },
] as const;

export type DaycareRegionId = (typeof DAYCARE_REGIONS)[number]['id'];

/**
 * Get the daycare region for a specific slot number
 * @deprecated Phase 1: Exported but not yet used. Reserved for Phase 2+ daycare region display
 */
export function getRegionForSlot(slot: number): DaycareRegionId | 'unknown' {
  for (const region of DAYCARE_REGIONS) {
    const [min, max] = region.slots;
    if (slot >= min && slot <= max) {
      return region.id;
    }
  }
  return 'unknown';
}
