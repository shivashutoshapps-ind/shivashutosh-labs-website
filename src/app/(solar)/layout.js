/**
 * Shivashutosh Solar Agency — Isolated Root Layout (/solarsystem)
 *
 * Dedicated root layout for the Solar System landing page so that
 * Google Tag Manager (GTM-TL6RDSDP) loads inside <head> exclusively on
 * https://shivashutoshlabs.com/solarsystem without affecting other routes.
 */
import { Inter } from 'next/font/google';
import '@/styles/globals.css';
import { siteConfig } from '@/lib/metadata';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
  weight: ['400', '500', '600', '700', '800'],
});

export const metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    template: '%s | Shivashutosh Labs',
    default: 'Shivashutosh Solar Agency | Shivashutosh Labs',
  },
  applicationName: 'Shivashutosh Labs',
  authors: [{ name: 'Shivashutosh Labs' }],
  creator: 'Shivashutosh Labs',
  publisher: 'Shivashutosh Labs',
};

export default function SolarRootLayout({ children }) {
  return (
    <html
      lang="hi"
      dir="ltr"
      className={`${inter.variable}`}
    >
      <head>
        {/* Google Tag Manager (GTM-TL6RDSDP) */}
        <script
          async
          src="https://www.googletagmanager.com/gtag/js?id=GTM-TL6RDSDP"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
`,
          }}
        />

        {/* Preconnect to Google Fonts CDN for performance */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />

        {/* Favicon */}
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="icon" type="image/x-icon" href="/favicon.ico" />

        {/* Viewport */}
        <meta name="viewport" content="width=device-width, initial-scale=1" />

        {/* Theme color */}
        <meta name="theme-color" content="#0A1628" />
      </head>
      <body style={{ fontFamily: 'var(--font-devanagari), var(--font-inter), system-ui, sans-serif' }}>
        {children}
      </body>
    </html>
  );
}
