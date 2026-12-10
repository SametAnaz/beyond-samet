import { Bricolage_Grotesque, Inter, JetBrains_Mono } from 'next/font/google';
import { siteUrl } from '@/lib/site';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { ThemeProvider } from 'next-themes';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import '../styles/globals.css';
import '../styles/admin.css';

const display = Bricolage_Grotesque({
  subsets: ['latin', 'latin-ext'],
  display: 'swap',
  variable: '--font-display',
});

const body = Inter({
  subsets: ['latin', 'latin-ext'],
  display: 'swap',
  variable: '--font-body',
});

const mono = JetBrains_Mono({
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
            <Navbar />
            <main className="main-content">
              {children}
            </main>
            <Footer />
          </div>
          <Analytics />
          <SpeedInsights />
        </ThemeProvider>
      </body>
    </html>
  );
}
