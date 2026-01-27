'use client';

import type { ReactNode } from 'react';
import type { ContainerType } from '@/utils/constants';
import { createContext, use, useMemo } from 'react';
import { useViewer } from '../viewer';

/**
 * Privacy settings for a user's Pokemon containers.
 */
export type PrivacySettings = {
  showParty: boolean;
  showDaycare: boolean;
  showPCBoxes: boolean;
  showDetailedStats: boolean;
  showIVs: boolean;
  showEVs: boolean;
  showNicknames: boolean;
  showShinyStatus: boolean;
};

const DEFAULT_PRIVACY_SETTINGS: PrivacySettings = {
  showParty: true,
  showDaycare: true,
  showPCBoxes: true,
  showDetailedStats: true,
  showIVs: true,
  showEVs: true,
  showNicknames: true,
  showShinyStatus: true,
};

export type PermissionsContextValue = {
  privacySettings: PrivacySettings;
  canViewContainer: (container: ContainerType) => boolean;
  canViewDetails: () => boolean;
  canViewIVs: () => boolean;
  canViewEVs: () => boolean;
  canViewNicknames: () => boolean;
  canViewShinyStatus: () => boolean;
  isLoadingPermissions: boolean;
};

const PermissionsContext = createContext<PermissionsContextValue | null>(null);

export type PermissionsProviderProps = {
  children: ReactNode;
  privacySettings?: PrivacySettings;
  isLoading?: boolean;
};

export function PermissionsProvider({
  children,
  privacySettings = DEFAULT_PRIVACY_SETTINGS,
  isLoading = false,
}: PermissionsProviderProps) {
  const { isViewingSelf } = useViewer();

  const value = useMemo<PermissionsContextValue>(() => {
    if (isViewingSelf) {
      return {
        privacySettings: DEFAULT_PRIVACY_SETTINGS,
        canViewContainer: () => true,
        canViewDetails: () => true,
        canViewIVs: () => true,
        canViewEVs: () => true,
        canViewNicknames: () => true,
        canViewShinyStatus: () => true,
        isLoadingPermissions: false,
      };
    }

    return {
      privacySettings,
      canViewContainer: (container: ContainerType) => {
        switch (container) {
          case 'party':
            return privacySettings.showParty;
          case 'daycare':
            return privacySettings.showDaycare;
          case 'pc_boxes':
            return privacySettings.showPCBoxes;
          default:
            return false;
        }
      },
      canViewDetails: () => privacySettings.showDetailedStats,
      canViewIVs: () => privacySettings.showIVs,
      canViewEVs: () => privacySettings.showEVs,
      canViewNicknames: () => privacySettings.showNicknames,
      canViewShinyStatus: () => privacySettings.showShinyStatus,
      isLoadingPermissions: isLoading,
    };
  }, [isViewingSelf, privacySettings, isLoading]);

  return <PermissionsContext value={value}>{children}</PermissionsContext>;
}

/**
 * Hook to access permission checks.
 * @throws {Error} If used outside PermissionsProvider
 */
export function usePermissions(): PermissionsContextValue {
  const context = use(PermissionsContext);
  if (!context) {
    throw new Error('usePermissions must be used within a PermissionsProvider');
  }
  return context;
}
