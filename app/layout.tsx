import { RootProvider } from 'fumadocs-ui/provider/next';
import './global.css';
import { Geologica } from 'next/font/google';
import type { Metadata } from 'next';
import { appName, siteUrl, withBasePath } from '@/lib/shared';

// The brand's faces, as in the main app. Geologica for all text, set sharp
// through its SHRP axis (global.css), so that axis ships with it. Code is
// set in Menlo, a system font, as in the main app, so nothing downloads for
// it (global.css, --font-mono). Geologica loads as a variable font: static weights can come back from Google at
// /l/font?kit=...&skey=... URLs, which break Turbopack's font loader.
const geologica = Geologica({
  variable: '--font-geologica',
  subsets: ['latin'],
  axes: ['SHRP'],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { template: `%s | ${appName}`, default: appName },
};

export default function Layout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="en"
      className={`${geologica.variable} antialiased`}
      suppressHydrationWarning
    >
      <body className="flex flex-col min-h-screen">
        {/* Light by default; the theme switch offers light and dark, with no
            system option. The search client doesn't know Next's basePath. */}
        <RootProvider
          theme={{ defaultTheme: 'light', enableSystem: false }}
          search={{ options: { api: withBasePath('/api/search') } }}
        >
          {children}
        </RootProvider>
      </body>
    </html>
  );
}
