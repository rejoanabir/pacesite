import './globals.css';
import { Outfit, DM_Sans } from 'next/font/google';

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
  display: 'swap',
  weight: ['400', '500', '600', '700', '800', '900'],
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dmsans',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
});

export const metadata = {
  metadataBase: new URL('https://pacesites.pages.dev'),
  title: 'Pace Sites — Blazing-Fast Websites for Modern Businesses',
  description: 'Custom, high-converting websites engineered for sub-second speed. Delivered in 48 hours with ৳0 mandatory hosting bills forever.',
  keywords: [
    'Pace Sites',
    'fast website development',
    'Next.js website agency',
    'Bangladesh web design',
    'WhatsApp lead capture website',
    'zero hosting fee websites',
    '48 hour website delivery',
  ],
  authors: [{ name: 'Pace Sites Team', url: 'https://pacesites.pages.dev' }],
  creator: 'Pace Sites',
  publisher: 'Pace Sites',
  formatDetection: {
    telephone: true,
    email: true,
    address: true,
  },
  icons: {
    icon: '/logo-mark.svg',
    shortcut: '/logo-mark.svg',
    apple: '/apple-touch-icon.png',
  },
  openGraph: {
    title: 'Pace Sites — Blazing-Fast Websites for Modern Businesses',
    description: 'Custom, high-converting websites engineered for sub-second speed. Delivered in 48 hours with ৳0 mandatory hosting bills.',
    url: 'https://pacesites.pages.dev',
    siteName: 'Pace Sites',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Pace Sites — Blazing-Fast Websites',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Pace Sites — Blazing-Fast Websites for Modern Businesses',
    description: 'Custom, high-converting websites engineered for sub-second speed. Delivered in 48 hours with ৳0 mandatory hosting fees.',
    images: ['/og-image.png'],
  },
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
};

export default function RootLayout({ children }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': 'https://pacesites.pages.dev/#organization',
    name: 'Pace Sites',
    url: 'https://pacesites.pages.dev',
    logo: 'https://pacesites.pages.dev/logo-full.svg',
    image: 'https://pacesites.pages.dev/og-image.png',
    description: 'Custom, high-converting websites engineered for sub-second speed. Delivered in 48 hours with ৳0 mandatory hosting fees.',
    telephone: '+8801870633866',
    email: 'hello@pacesites.com',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'House 42, Road 11, Block D, Banani',
      addressLocality: 'Dhaka',
      postalCode: '1213',
      addressCountry: 'BD',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: '23.7937',
      longitude: '90.4066',
    },
    priceRange: '৳2,999 - ৳14,999',
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
          'Sunday',
        ],
        opens: '09:00',
        closes: '22:00',
      },
    ],
  };

  return (
    <html lang="en" className={`scroll-smooth ${outfit.variable} ${dmSans.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans antialiased bg-[#FAFAFA] text-ink selection:bg-cobalt/10 selection:text-cobalt">
        {children}
      </body>
    </html>
  );
}
