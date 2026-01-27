'use client';

import { Card } from '@/components/ui/card';
import { cn } from '@/utils/cn';
import { useState } from 'react';
import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import { PokemonCardProvider } from './Context';
import type { PokemonCardContextValue } from './Context';

export type PokemonCardRootProps = {
  children: ReactNode;
  pokemon: PokemonCardContextValue['pokemon'];
  owner?: PokemonCardContextValue['owner'];
  permissions?: PokemonCardContextValue['permissions'];
  onClick?: () => void;
} & Omit<ComponentPropsWithoutRef<'button'>, 'onClick'>;

/**
 * PokemonCard.Root is the outer container for compound card components.
 *
 * Features:
 * - Provides context to child components (Header, Body, Footer)
 * - Handles click events
 * - Phase 2: Accepts owner and permissions props
 * - Accessible button with proper focus styles
 *
 * @example
 * <PokemonCard.Root pokemon={p} onClick={() => openModal(p)}>
 *   <PokemonCard.Header pokemon={p} />
 *   <PokemonCard.Body pokemon={p} />
 *   <PokemonCard.Footer pokemon={p} />
 * </PokemonCard.Root>
 */
export function PokemonCardRoot({
  children,
  pokemon,
  owner,
  permissions,
  onClick,
  className,
  ...rest
}: PokemonCardRootProps) {
  const [isHovered, setIsHovered] = useState(false);

  const contextValue: PokemonCardContextValue = {
    pokemon,
    owner,
    permissions,
    isHovered,
  };

  return (
    <PokemonCardProvider value={contextValue}>
      <button
        type="button"
        onClick={onClick}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className={cn('text-left w-full h-full group will-change-transform cursor-pointer', className)}
        {...rest}
      >
        <Card className="group h-full w-full cursor-pointer overflow-hidden border-gray-200 bg-white text-left transition-all duration-300 will-change-transform group-hover:-translate-y-1 group-hover:border-primary/50 group-hover:shadow-2xl hover:scale-[1.02] hover:border-primary/50 hover:shadow-lg dark:border-slate-700 dark:bg-slate-900">
          {children}
        </Card>
      </button>
    </PokemonCardProvider>
  );
}
