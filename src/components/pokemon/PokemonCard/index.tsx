/**
 * PokemonCard Compound Component
 *
 * A flexible, composable card for displaying Pokemon with Phase 2 multi-user support.
 *
 * @example
 * // Phase 1: Basic usage
 * <PokemonCard.Root pokemon={p} onClick={() => openModal(p)}>
 *   <PokemonCard.Header />
 *   <PokemonCard.Body />
 *   <PokemonCard.Footer />
 * </PokemonCard.Root>
 *
 * @example
 * // Phase 2: With owner metadata
 * <PokemonCard.Root
 *   pokemon={p}
 *   owner={{ userId: "123", displayName: "Ash" }}
 *   onClick={() => openModal(p)}>
 *   <PokemonCard.Header showOwner />
 *   <PokemonCard.Body />
 *   <PokemonCard.Footer />
 * </PokemonCard.Root>
 *
 * @example
 * // Loading state
 * <PokemonCard.Skeleton />
 */

import { PokemonCardBody } from './Body';
import { PokemonCardDense } from './Dense';
import { PokemonCardFooter } from './Footer';
import { PokemonCardHeader } from './Header';
import { PokemonCardRoot } from './Root';
import { PokemonCardSkeleton } from './Skeleton';

// Named exports for tree-shaking
export type { PokemonCardBodyProps } from './Body';
export type { PokemonCardDenseProps } from './Dense';
export type { PokemonCardFooterProps } from './Footer';
export type { PokemonCardHeaderProps } from './Header';
export type { PokemonCardRootProps } from './Root';
export type { PokemonCardSkeletonProps } from './Skeleton';
export { PokemonCardBody, PokemonCardDense, PokemonCardFooter, PokemonCardHeader, PokemonCardRoot, PokemonCardSkeleton };

// Compound component pattern - exported as default to avoid Fast Refresh issues
const PokemonCard = {
  Root: PokemonCardRoot,
  Header: PokemonCardHeader,
  Body: PokemonCardBody,
  Dense: PokemonCardDense,
  Footer: PokemonCardFooter,
  Skeleton: PokemonCardSkeleton,
};

export default PokemonCard;
