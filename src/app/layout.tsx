import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { cn } from '@/lib/utils';
import { GameStateProvider } from '@/components/game/game-state-provider';
import { LanguageProvider } from '@/hooks/use-localization';

export const metadata: Metadata = {
  title: 'TerraNova',
  description:
    'An interactive simulation game about environmental and societal decision-making.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=PT+Sans:wght@400;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        className={cn(
          'min-h-screen bg-background font-body antialiased'
        )}
      >
        <LanguageProvider>
          <GameStateProvider>
            <main>{children}</main>
          </GameStateProvider>
        </LanguageProvider>
        <Toaster />
      </body>
    </html>
  );
}
