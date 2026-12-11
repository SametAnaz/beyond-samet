import { Barlow_Condensed, IBM_Plex_Sans, IBM_Plex_Mono } from 'next/font/google';
import { siteUrl } from '@/lib/site';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { ThemeProvider } from 'next-themes';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import PublicOnly from './components/PublicOnly';
import '../styles/globals.css';
import '../styles/admin.css';

const display = Barlow_Condensed({
  weight: ['500', '600', '700'],
  subsets: ['latin', 'latin-ext'],
  display: 'swap',
  variable: '--font-display',
});

const body = IBM_Plex_Sans({
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  subsets: ['latin', 'latin-ext'],
  display: 'swap',
  variable: '--font-body',
});

const mono = IBM_Plex_Mono({
  weight: ['400', '500'],
  subsets: ['latin', 'latin-ext'],
  display: 'swap',
  variable: '--font-mono',
});

export const metadata = {
  metadataBase: new URL(siteUrl),
  openGraph: { siteName: 'Beyond Samet', locale: 'tr_TR', type: 'website' },
  twitter: { card: 'summary_large_image' },
  title: {
    template: '%s - Beyond Samet',
    default: 'Beyond Samet',
  },
  description: 'Samet Anaz kişisel blog ve portföy sitesi',
};

export default function RootLayout({ children }) {
  return (
    <html lang="tr" className={`${display.variable} ${body.variable} ${mono.variable}`} suppressHydrationWarning>
      <body id="top">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem={true}
          enableColorScheme={true}
        >
          <div className="layout">
            <PublicOnly>
              <Navbar />
            </PublicOnly>
            <main className="main-content">
              {children}
            </main>
            <PublicOnly>
              <Footer />
            </PublicOnly>
          </div>
          <Analytics />
          <SpeedInsights />
        </ThemeProvider>
      </body>
    </html>
  );
}
