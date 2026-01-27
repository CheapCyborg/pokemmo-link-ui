'use client';

import type { ReactNode } from 'react';
import { ViewerProvider } from '@/contexts/viewer';
import { PermissionsProvider } from '@/contexts/permissions';

type AppProvidersProps = {
  children: ReactNode;
  currentUserId?: string;
  currentUserDisplayName?: string;
};

export function AppProviders({
  children,
  currentUserId,
  currentUserDisplayName,
}: AppProvidersProps) {
  return (
    <ViewerProvider
      currentUserId={currentUserId}
      currentUserDisplayName={currentUserDisplayName}
    >
      <PermissionsProvider>
        {children}
      </PermissionsProvider>
    </ViewerProvider>
  );
}
