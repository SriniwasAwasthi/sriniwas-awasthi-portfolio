import type { Metadata, Viewport } from 'next';
import Script from 'next/script';
import { inter, outfit, caveat } from './fonts';
import './globals.css';
import { ThemeProvider } from '@/components/providers/theme-provider';
import { siteConfig } from '@/config/site';
import { JsonLd } from '@/components/JsonLd';

/* ─────────────────────────────────────────────
   Viewport (separate export per Next.js 14+)
───────────────────────────────────────────── */
export const viewport: Viewport = {
  themeColor: '#030503',
  width: 'device-width',
  initialScale: 1,
};

/* ─────────────────────────────────────────────
   Full Metadata
───────────────────────────────────────────── */
export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),

  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,

  keywords: [
    'Sriniwas',
    'Sriniwas Awasthi',
    'Software Engineer Portfolio',
    'Computer Science Engineering',
    'Full Stack Developer',
    'AI Enthusiast',
    'Next.js Portfolio',
    'React Developer',
    'TypeScript Developer',
    'Java Developer',
    'Python Developer',
    'Bengaluru Developer',
    'PDA College of Engineering',
    'Student Portfolio',
    'AI Agents',
    'Web Development',
  ],

  authors: [{ name: 'Sriniwas Awasthi', url: siteConfig.url }],
  creator: 'Sriniwas Awasthi',
  publisher: 'Sriniwas Awasthi',

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },

  alternates: {
    canonical: siteConfig.url,
  },

  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteConfig.url,
    title: siteConfig.ogTitle,
    description: siteConfig.ogDescription,
    siteName: siteConfig.name,
    images: [
      {
        url: '/large-banner.jpg',
        secureUrl: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: `${siteConfig.name} — Full-Stack Software Engineer & AI Builder`,
        type: 'image/jpeg',
      },
    ],
  },

  twitter: {
    card: 'summary_large_image',
    title: siteConfig.ogTitle,
    description: siteConfig.ogDescription,
    images: ['/large-banner.jpg'],
    creator: '@SriniwasAwasthi',
  },

  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon.png', type: 'image/png', sizes: '192x192' },
    ],
    shortcut: '/favicon.ico',
    apple: [{ url: '/apple-icon.png', sizes: '180x180', type: 'image/png' }],
    other: [{ rel: 'manifest', url: '/site.webmanifest' }],
  },

  category: 'technology',
};

/* ─────────────────────────────────────────────
   Root Layout
───────────────────────────────────────────── */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${outfit.variable} ${caveat.variable} font-sans antialiased`}
      >
        <JsonLd />
        {/* Instant anchor navigation & initial hash jump alignment */}
        <Script id="anchor-smooth-scroll" strategy="afterInteractive">
          {`
            function scrollToHashTarget(hash, smooth) {
              if (!hash || hash === '#') return;
              var target = document.getElementById(hash.slice(1));
              if (!target) return;
              target.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'start' });
            }
            if (window.location.hash) {
              requestAnimationFrame(function() {
                scrollToHashTarget(window.location.hash, false);
              });
            }
            document.addEventListener('click', function(e) {
              var el = e.target.closest('a[href^="#"], a[href^="/#"]');
              if (!el) return;
              var rawHref = el.getAttribute('href') || '';
              var hash = rawHref.startsWith('/#') ? rawHref.slice(1) : rawHref;
              if (!hash || hash === '#') return;
              var target = document.getElementById(hash.slice(1));
              if (!target) return;
              e.preventDefault();
              target.scrollIntoView({ behavior: 'smooth', block: 'start' });
              history.pushState(null, '', hash);
            });
          `}
        </Script>
        {/* Google Analytics 4 (GA4) — lazyOnload so analytics never blocks initial window.load */}
        {siteConfig.googleAnalyticsId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${siteConfig.googleAnalyticsId}`}
              strategy="lazyOnload"
            />
            <Script id="google-analytics-init" strategy="lazyOnload">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${siteConfig.googleAnalyticsId}', {
                  page_path: window.location.pathname,
                });
              `}
            </Script>
          </>
        )}
        <ThemeProvider>
          <div className="relative min-h-screen bg-background text-foreground">{children}</div>
        </ThemeProvider>
      </body>
    </html>
  );
}
