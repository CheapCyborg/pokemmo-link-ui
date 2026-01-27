import '@/styles/global.css';
import { AppHeader } from '@/components/shared/AppHeader';
import { AppProviders } from '@/providers/AppProviders';
import { ClerkProviderWithTheme } from '@/providers/ClerkProvider';
import { QueryProvider } from '@/providers/QueryProvider';
import { ThemeProvider } from '@/providers/ThemeProvider';
import { currentUser } from '@clerk/nextjs/server';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'PokeMMO Link - Real-time Companion',
  description: 'Live Pokemon party, daycare, and PC viewer for PokeMMO',
  icons: [
    { rel: 'apple-touch-icon', url: '/apple-touch-icon.png' },
    { rel: 'icon', type: 'image/png', sizes: '32x32', url: '/favicon-32x32.png' },
    { rel: 'icon', type: 'image/png', sizes: '16x16', url: '/favicon-16x16.png' },
    { rel: 'icon', url: '/favicon.ico' },
  ],
};

export default async function RootLayout(props: { children: React.ReactNode }) {
  const user = await currentUser();

  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <ClerkProviderWithTheme>
            <QueryProvider>
              <AppProviders
                currentUserId={user?.id}
                currentUserDisplayName={user?.firstName ?? 'Trainer'}
              >
                <AppHeader />
                {props.children}
              </AppProviders>
            </QueryProvider>
          </ClerkProviderWithTheme>
        </ThemeProvider>
      </body>
    </html>
  );
}
