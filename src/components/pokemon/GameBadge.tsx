import type { VariantProps } from 'class-variance-authority';
import type { ReactNode } from 'react';
import type { Nature, PokemonType } from '@/utils/constants';
import { cva } from 'class-variance-authority';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { NATURE_EFFECTS, STAT_LABELS } from '@/utils/constants';
import {
  badgeVariants as genericBadgeVariants,
  natureVariants,
  pokemonTypeVariants,
  statusConditionVariants,
} from '@/utils/styles';

import { cn } from '@/utils/Helpers';

const badgeSizeVariants = cva('', {
  variants: {
    size: {
      xs: 'h-[18px] min-w-[50px] px-1.5 text-[8px]',
      sm: 'h-[20px] min-w-[68px] px-2 text-[9px]',
      md: 'h-[22px] min-w-[76px] px-2.5 text-[10px]',
      lg: 'h-[24px] min-w-[84px] px-3 text-xs',
    },
  },
  defaultVariants: {
    size: 'xs',
  },
});

export type GameBadgeProps = {
  children: ReactNode;
  className?: string;
  icon?: ReactNode;
  owner?: {
    userId: string;
    displayName: string;
  };
  tooltip?: string;
  variant?: string;
  size?: VariantProps<typeof badgeSizeVariants>['size'];
};

export function GameBadge({ children, className, variant = 'default', size, icon, owner, tooltip }: GameBadgeProps) {
  let badgeClass = '';

  if (['fire', 'water', 'grass', 'electric', 'ice', 'fighting', 'poison', 'ground', 'flying', 'psychic', 'bug', 'rock', 'ghost', 'dragon', 'dark', 'steel', 'fairy', 'normal'].includes(variant)) {
    badgeClass = pokemonTypeVariants({ type: variant as any });
  } else if (['healthy', 'poisoned', 'burned', 'frozen', 'paralyzed', 'asleep'].includes(variant)) {
    badgeClass = statusConditionVariants({ status: variant as any });
  } else if (variant.endsWith('-boost') || variant === 'neutral-nature') {
    const boost = variant === 'neutral-nature' ? 'neutral' : variant.replace('-boost', '');
    badgeClass = natureVariants({ boost: boost as any });
  } else {
    badgeClass = genericBadgeVariants({ variant: variant as any });
  }

  const finalClass = cn(
    badgeClass,
    badgeSizeVariants({ size }),
    className,
  );

  // We use the Shadcn Badge but override styles via className
  // We use variant="outline" as a base to avoid default background colors interfering too much,
  // though our badgeClass usually sets bg-xxx which overrides it.
  const badge = (
    <Badge variant="outline" className={cn('border-0', finalClass)}>
      {icon}
      {children}
    </Badge>
  );

  if (owner || tooltip) {
    const tooltipText = tooltip ?? (owner ? `Owned by ${owner.displayName}` : undefined);

    if (!tooltipText) {
      return badge;
    }

    return (
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>{badge}</TooltipTrigger>
          <TooltipContent>
            <p>{tooltipText}</p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    );
  }

  return badge;
}

export type TypeBadgeProps = {
  type: PokemonType | string | null | undefined;
  className?: string;
  size?: GameBadgeProps['size'];
  owner?: GameBadgeProps['owner'];
};

export function TypeBadge({ type, className, size = 'md', owner }: TypeBadgeProps) {
  if (!type) {
    return null;
  }

  const normalizedType = type.toLowerCase();
  const iconSize = size === 'xs' ? 10 : size === 'sm' ? 12 : size === 'lg' ? 16 : 14;

  return (
    <GameBadge
      variant={normalizedType}
      size={size}
      className={className}
      owner={owner}
      icon={(
        <Image
          src={`https://raw.githubusercontent.com/duiker101/pokemon-type-svg-icons/master/icons/${normalizedType}.svg`}
          alt={normalizedType}
          width={iconSize}
          height={iconSize}
          className="mr-1 inline-block"
        />
      )}
    >
      {normalizedType}
    </GameBadge>
  );
}

export type NatureBadgeProps = {
  nature: Nature | string | null | undefined;
  className?: string;
  size?: GameBadgeProps['size'];
  owner?: GameBadgeProps['owner'];
};

export function NatureBadge({ nature, className, size = 'sm', owner }: NatureBadgeProps) {
  if (!nature) {
    return null;
  }

  const effect = NATURE_EFFECTS[nature as Nature];
  let variant = 'neutral-nature';
  let label = nature;

  if (effect && effect.boost) {
    const boosted = effect.boost;
    if (['atk', 'def', 'spa', 'spd', 'spe'].includes(boosted)) {
      variant = `${boosted}-boost`;
    }

    if (effect.reduce) {
      const boostLabel = STAT_LABELS[effect.boost];
      const reduceLabel = STAT_LABELS[effect.reduce];
      label = `${nature} (+${boostLabel} -${reduceLabel})`;
    }
  }

  return (
    <GameBadge variant={variant} size={size} className={className} owner={owner}>
      {label}
    </GameBadge>
  );
}

export type StatusBadgeProps = {
  status: string;
  className?: string;
  size?: GameBadgeProps['size'];
};

export function StatusBadge({ status, className, size = 'md' }: StatusBadgeProps) {
  return (
    <GameBadge variant={status.toLowerCase()} size={size} className={className}>
      {status}
    </GameBadge>
  );
}
