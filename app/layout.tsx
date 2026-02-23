import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/ThemeProvider';
import { Nav } from '@/components/layout/Nav';
import { Footer } from '@/components/layout/Footer';
import { CommandPaletteTrigger } from '@/components/CommandPaletteTrigger';
import { StructuredData } from '@/components/StructuredData';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Tahbas — Full-Stack Builds & AI Automations',
    template: '%s | Tahbas',
  },
  description:
    'UAE-based, NYU alumni. We build full-stack applications and AI automations for founders, operators, and product teams. Engineering excellence, delivery reliability, business impact.',
  keywords: ['full-stack development', 'AI automation', 'UAE', 'web development', 'software consulting'],
  authors: [{ name: 'Tahbas', url: 'https://tahbas.com' }],
  openGraph: {
    type: 'website',
    locale: 'en_AE',
    url: 'https://tahbas.com',
    siteName: 'Tahbas',
    title: 'Tahbas — Full-Stack Builds & AI Automations',
    description: 'UAE-based. We build full-stack applications and AI automations with speed and business clarity.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Tahbas — Full-Stack Builds & AI Automations',
    description: 'UAE-based. Full-stack applications and AI automations.',
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans min-h-screen flex flex-col`}>
        <StructuredData />
        <ThemeProvider>
          <Nav />
          <main className="flex-1">{children}</main>
          <Footer />
          <CommandPaletteTrigger />
        </ThemeProvider>
      </body>
    </html>
  );
}
