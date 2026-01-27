'use client';

import type { ReactNode } from 'react';
import { createContext, use, useMemo } from 'react';

/**
 * ViewMode determines how data is displayed to the viewer.
 *
 * - 'own': Viewing own data (full access, can edit/manage)
 * - 'friend': Viewing friend's data (respects their privacy settings)
 * - 'public': Viewing public profile (limited data visibility)
 */
export type ViewMode = 'own' | 'friend' | 'public';

/**
 * ViewerContextValue defines who is viewing and what they are viewing.
 */
export type ViewerContextValue = {
  currentUserId: string;
  viewingUserId: string;
  isViewingSelf: boolean;
  viewMode: ViewMode;
  currentUserDisplayName: string;
  viewingUserDisplayName: string;
};

const ViewerContext = createContext<ViewerContextValue | null>(null);

export type ViewerProviderProps = {
  children: ReactNode;
  currentUserId?: string;
  viewingUserId?: string;
  currentUserDisplayName?: string;
  viewingUserDisplayName?: string;
};

export function ViewerProvider({
  children,
  currentUserId = 'local-poc',
  viewingUserId,
  currentUserDisplayName = 'Local Trainer',
  viewingUserDisplayName,
}: ViewerProviderProps) {
  const actualViewingUserId = viewingUserId ?? currentUserId;
  const actualViewingUserDisplayName = viewingUserDisplayName ?? currentUserDisplayName;
  const isViewingSelf = currentUserId === actualViewingUserId;

  const value = useMemo<ViewerContextValue>(
    () => ({
      currentUserId,
      viewingUserId: actualViewingUserId,
      isViewingSelf,
      viewMode: isViewingSelf ? 'own' : 'friend',
      currentUserDisplayName,
      viewingUserDisplayName: actualViewingUserDisplayName,
    }),
    [currentUserId, actualViewingUserId, isViewingSelf, currentUserDisplayName, actualViewingUserDisplayName],
  );

  return <ViewerContext value={value}>{children}</ViewerContext>;
}

/**
 * Hook to access the ViewerContext.
 * @throws {Error} If used outside ViewerProvider
 */
export function useViewer(): ViewerContextValue {
  const context = use(ViewerContext);
  if (!context) {
    throw new Error('useViewer must be used within a ViewerProvider');
  }
  return context;
}
