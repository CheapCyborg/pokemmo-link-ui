'use client';

import { ClerkProvider } from '@clerk/nextjs';
import { dark } from '@clerk/themes';
import { useTheme } from 'next-themes';
import React from 'react';

export function ClerkProviderWithTheme({
  children,
  appearance,
  ...props
}: React.ComponentProps<typeof ClerkProvider>) {
  const { theme, systemTheme } = useTheme();

  const currentTheme = theme === 'system' ? systemTheme : theme;

  return (
    <ClerkProvider
      appearance={{
        baseTheme: currentTheme === 'dark' ? dark : undefined,
        ...appearance,
      }}
      {...props}
    >
      {children}
    </ClerkProvider>
  );
}
