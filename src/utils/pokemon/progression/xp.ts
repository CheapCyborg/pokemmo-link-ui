import type { GrowthRate } from '@/utils/constants';
import { GROWTH_RATES } from '@/utils/constants';

function isGrowthRate(value: unknown): value is GrowthRate {
  return typeof value === 'string' && (GROWTH_RATES as readonly string[]).includes(value);
}

export function getXpForLevel(level: number, rate: GrowthRate | string | undefined): number {
  if (level <= 1) {
    return 0;
  }

  const effectiveRate: GrowthRate = isGrowthRate(rate) ? rate : 'medium-fast';

  const n = level;
  const n2 = n * n;
  const n3 = n * n * n;

  switch (effectiveRate) {
    case 'erratic': {
      if (n < 50) {
        return (n3 * (100 - n)) / 50;
      }
      if (n < 68) {
        return (n3 * (150 - n)) / 100;
      }
      if (n < 98) {
        return (n3 * (1911 - 10 * n)) / 1500;
      }
      return (n3 * (160 - n)) / 100;
    }
    case 'fast':
      return (4 * n3) / 5;
    case 'medium-fast':
      return n3;
    case 'medium-slow':
      return (6 * n3) / 5 - 15 * n2 + 100 * n - 140;
    case 'slow':
      return (5 * n3) / 4;
    case 'fluctuating': {
      if (n < 15) {
        return (n3 * (Math.floor((n + 1) / 3) + 24)) / 50;
      }
      if (n < 36) {
        return (n3 * (n + 14)) / 50;
      }
      return (n3 * (Math.floor(n / 2) + 32)) / 50;
    }
    default:
      return n3;
  }
}

/**
 * Calculates the progress percentage towards the next level.
 * Returns a value between 0 and 100.
 */
export function getLevelProgress(currentXp: number, currentLevel: number, rate: GrowthRate | string | undefined): number {
  if (currentLevel >= 100) {
    return 100;
  }

  const effectiveRate = isGrowthRate(rate) ? rate : undefined;
  if (!effectiveRate) {
    return 0;
  }

  const currentLevelXp = getXpForLevel(currentLevel, effectiveRate);
  const nextLevelXp = getXpForLevel(currentLevel + 1, effectiveRate);

  const xpIntoLevel = currentXp - currentLevelXp;
  const xpNeededForLevel = nextLevelXp - currentLevelXp;

  if (xpNeededForLevel <= 0) {
    return 100;
  }

  return Math.max(0, Math.min(100, Math.round((xpIntoLevel / xpNeededForLevel) * 100)));
}
