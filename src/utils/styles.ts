import { cva } from 'class-variance-authority';

// ============================================================================
// POKEMON TYPE VARIANTS
// ============================================================================

export const pokemonTypeVariants = cva(
  'inline-flex items-center justify-center rounded-full px-2.5 py-0.5 text-xs font-bold tracking-wide uppercase ring-1 ring-inset',
  {
    variants: {
      type: {
        fire: 'bg-type-fire text-white ring-type-fire',
        water: 'bg-type-water text-white ring-type-water',
        grass: 'bg-type-grass text-white ring-type-grass',
        electric: 'bg-type-electric text-gray-800 ring-type-electric',
        ice: 'bg-type-ice text-gray-800 ring-type-ice',
        fighting: 'bg-type-fighting text-white ring-type-fighting',
        poison: 'bg-type-poison text-white ring-type-poison',
        ground: 'bg-type-ground text-gray-800 ring-type-ground',
        flying: 'bg-type-flying text-white ring-type-flying',
        psychic: 'bg-type-psychic text-white ring-type-psychic',
        bug: 'bg-type-bug text-white ring-type-bug',
        rock: 'bg-type-rock text-white ring-type-rock',
        ghost: 'bg-type-ghost text-white ring-type-ghost',
        dragon: 'bg-type-dragon text-white ring-type-dragon',
        dark: 'bg-type-dark text-white ring-type-dark',
        steel: 'bg-type-steel text-gray-800 ring-type-steel',
        fairy: 'bg-type-fairy text-gray-800 ring-type-fairy',
        normal: 'bg-type-normal text-white ring-type-normal',
      },
    },
    defaultVariants: {
      type: 'normal',
    },
  },
);

// ============================================================================
// STATUS CONDITION VARIANTS
// ============================================================================

export const statusConditionVariants = cva(
  'inline-flex items-center rounded-md px-2 py-1 text-xs font-bold tracking-wide uppercase ring-1 ring-inset',
  {
    variants: {
      status: {
        healthy: 'bg-status-healthy text-white ring-status-healthy',
        poisoned: 'bg-status-poisoned text-white ring-status-poisoned',
        burned: 'bg-status-burned text-white ring-status-burned',
        frozen: 'bg-status-frozen text-gray-800 ring-status-frozen',
        paralyzed: 'bg-status-paralyzed text-gray-800 ring-status-paralyzed',
        asleep: 'bg-status-asleep text-white ring-status-asleep',
      },
    },
    defaultVariants: {
      status: 'healthy',
    },
  },
);

// ============================================================================
// STAT BAR VARIANTS
// ============================================================================

export const statBarVariants = cva('h-full transition-all duration-500', {
  variants: {
    stat: {
      hp: 'bg-stat-hp',
      atk: 'bg-stat-atk',
      def: 'bg-stat-def',
      spa: 'bg-stat-spa',
      spd: 'bg-stat-spd',
      spe: 'bg-stat-spe',
    },
  },
  defaultVariants: {
    stat: 'hp',
  },
});

// ============================================================================
// GENDER ICON VARIANTS
// ============================================================================

export const genderIconVariants = cva('', {
  variants: {
    gender: {
      male: 'text-gender-male',
      female: 'text-gender-female',
      genderless: 'text-gender-genderless',
    },
  },
});

// ============================================================================
// SPECIAL INDICATOR VARIANTS
// ============================================================================

export const specialIndicatorVariants = cva('', {
  variants: {
    type: {
      shiny: 'fill-rarity-shiny text-rarity-shiny drop-shadow-shiny',
      alpha: 'fill-rarity-alpha drop-shadow-alpha',
    },
  },
});

// ============================================================================
// NATURE VARIANTS
// ============================================================================

export const natureVariants = cva(
  'inline-flex items-center justify-center gap-1 rounded-full border font-bold tracking-wide uppercase shadow-sm',
  {
    variants: {
      boost: {
        atk: 'border-stat-atk/30 bg-stat-atk/10 text-stat-atk',
        def: 'border-stat-def/30 bg-stat-def/10 text-stat-def',
        spa: 'border-stat-spa/30 bg-stat-spa/10 text-stat-spa',
        spd: 'border-stat-spd/30 bg-stat-spd/10 text-stat-spd',
        spe: 'border-stat-spe/30 bg-stat-spe/10 text-stat-spe',
        neutral: 'border-slate-200 bg-slate-100 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300',
      },
    },
    defaultVariants: {
      boost: 'neutral',
    },
  },
);

// ============================================================================
// BADGE VARIANTS
// ============================================================================

export const badgeVariants = cva(
  'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:outline-none',
  {
    variants: {
      variant: {
        default:
          'border-transparent bg-primary text-primary-foreground hover:bg-primary/80',
        secondary:
          'border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80',
        destructive:
          'border-transparent bg-destructive text-white hover:bg-destructive/80',
        outline: 'text-foreground',
        // Custom variants from POKEMON_THEME
        info: 'border-badge-info-border bg-badge-info-bg text-badge-info-text',
        success: 'border-badge-success-border bg-badge-success-bg text-badge-success-text',
        warning: 'border-badge-warning-border bg-badge-warning-bg text-badge-warning-text',
        error: 'border-badge-error-border bg-badge-error-bg text-badge-error-text',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
);

// ============================================================================
// NATURE LABEL VARIANTS
// ============================================================================

export const natureLabelVariants = cva('', {
  variants: {
    effect: {
      boost: 'text-nature-boost',
      reduce: 'text-nature-reduce',
      neutral: 'text-nature-neutral',
    },
  },
  defaultVariants: {
    effect: 'neutral',
  },
});

export const pokemonVariants = {
  type: pokemonTypeVariants,
  status: statusConditionVariants,
  statBar: statBarVariants,
  gender: genderIconVariants,
  special: specialIndicatorVariants,
  nature: natureVariants,
  natureLabel: natureLabelVariants,
  badge: badgeVariants,
};

// ============================================================================
// CARD SECTION VARIANTS
// ============================================================================

/**
 * Card section backgrounds and borders for PokemonCard components
 */
export const cardSectionVariants = cva('', {
  variants: {
    section: {
      // Header with gradient background
      header: 'border-b border-gray-100 bg-gradient-to-br from-gray-50 to-gray-100 dark:border-slate-700 dark:from-slate-800 dark:to-slate-900',
      // Dense header (simpler background)
      denseHeader: 'border-b border-slate-100 bg-slate-50 dark:border-slate-700 dark:bg-slate-800/50',
      // Footer section
      footer: 'border-t border-gray-100 bg-gray-50 dark:border-slate-700 dark:bg-slate-800/50',
      // Stats grid divider
      statsGrid: ' border-gray-100 dark:border-slate-700',
    },
  },
});

/**
 * Inline badge variants for level, IV count, etc.
 */
export const inlineBadgeVariants = cva('rounded leading-none font-bold shadow-sm', {
  variants: {
    type: {
      // Level badge (high contrast)
      level: 'bg-slate-900 text-white dark:bg-white dark:text-slate-900',
      // Level badge for dense view
      levelDense: 'bg-slate-200 text-slate-600 dark:bg-slate-700 dark:text-slate-300',
      // Perfect IV count (green accent)
      ivCount: 'border border-green-200 bg-green-50 text-green-700 dark:border-green-800 dark:bg-green-900/40 dark:text-green-400',
      // Daycare status (indigo accent)
      daycare: 'bg-indigo-50 text-indigo-500 dark:bg-indigo-950/30',
    },
  },
});

/**
 * Text color variants for various text roles
 */
export const textColorVariants = cva('', {
  variants: {
    role: {
      // Dex number, stat labels
      muted: 'text-slate-400 dark:text-slate-500',
      // Species name
      secondary: 'text-gray-500 dark:text-gray-400',
      // Primary heading text
      heading: 'text-gray-800 dark:text-gray-100',
      // Body text for stats
      body: 'text-slate-600 dark:text-slate-300',
      // Strong body text
      bodyStrong: 'text-slate-700 dark:text-slate-200',
      // Ability text (normal)
      abilityNormal: 'text-gray-600 dark:text-gray-300',
      // Ability text (hidden)
      abilityHidden: 'text-yellow-500 dark:text-yellow-400',
      // Unknown/placeholder
      placeholder: 'text-gray-400 dark:text-gray-500',
      // Footer metadata
      footerText: 'text-gray-400 dark:text-slate-400',
      // Item indicator
      item: 'text-green-500 dark:text-green-400',
    },
  },
});

/**
 * Progress bar background variants
 */
export const progressBarVariants = cva('w-full overflow-hidden rounded-full', {
  variants: {
    type: {
      hp: 'h-1.5 bg-gray-200 dark:bg-slate-700',
      xp: 'h-1 bg-gray-200 dark:bg-slate-700',
      stat: 'h-2 bg-slate-100 dark:bg-slate-800',
    },
  },
});

// ============================================================================
// HELPER FUNCTIONS
// ============================================================================

export const TYPOGRAPHY_SCALE = {
  'stat-label': 'text-[length:var(--text-stat-label)]',
  'stat-value': 'text-[length:var(--text-stat-value)]',
  'stat-meta': 'text-[length:var(--text-stat-meta)]',
  'badge-text': 'text-[length:var(--text-badge-text)]',
  'tiny-label': 'text-[length:var(--text-tiny-label)]',
} as const;

export function getIVColorClasses(iv: number): string {
  if (iv === 31) {
    return 'text-green-600 dark:text-green-400';
  }
  if (iv === 0) {
    return 'text-red-500 dark:text-red-400';
  }
  if (iv >= 25) {
    return 'text-emerald-500 dark:text-emerald-400';
  }
  if (iv >= 20) {
    return 'text-cyan-500 dark:text-cyan-400';
  }
  return 'text-indigo-500 dark:text-indigo-400';
}

export function getEVColorClasses(ev: number | undefined): string {
  return (ev ?? 0) > 0
    ? 'text-amber-600 dark:text-amber-400'
    : 'text-slate-300 dark:text-slate-600';
}

export function getNatureLabelStyle(natureEffect?: number): {
  labelColor: string;
  sign: '+' | '-' | null;
} {
  if (!natureEffect || natureEffect === 1.0) {
    return {
      labelColor: natureLabelVariants({ effect: 'neutral' }),
      sign: null,
    };
  }

  if (natureEffect > 1.0) {
    return {
      labelColor: natureLabelVariants({ effect: 'boost' }),
      sign: '+',
    };
  }

  return {
    labelColor: natureLabelVariants({ effect: 'reduce' }),
    sign: '-',
  };
}

export const HP_COLORS = ['red', 'yellow', 'green'] as const;
export type HpColor = (typeof HP_COLORS)[number];

export const HP_COLOR_CLASSES = {
  red: 'bg-red-500',
  yellow: 'bg-yellow-500',
  green: 'bg-green-500',
} as const;

export type HpColorClass = (typeof HP_COLOR_CLASSES)[keyof typeof HP_COLOR_CLASSES];
