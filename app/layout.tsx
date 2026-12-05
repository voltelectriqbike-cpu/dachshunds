import type { Metadata, Viewport } from 'next';
import { Playfair_Display, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const playfair = Playfair_Display({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-playfair',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-jakarta',
});

const siteUrl = process.env.APP_URL || 'https://royalcrowndachshunds.com';

export const viewport: Viewport = {
  themeColor: '#FAF8F5',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  title: 'Dachshund Puppies for Sale | Royal Crown Dachshunds USA',
  description:
    'Health-tested AKC Dachshund puppies for sale across the USA. Miniature Smooth, English Cream Longhaired & Dapple pups with a 10-year warranty & flight nanny.',
  metadataBase: new URL(siteUrl),
  icons: {
    icon: [
      { url: '/icon.jpg', type: 'image/jpeg' },
      { url: '/images/site-icon.jpg', type: 'image/jpeg' },
    ],
    shortcut: ['/images/site-icon.jpg'],
    apple: [{ url: '/apple-icon.jpg', type: 'image/jpeg' }],
  },
  keywords: [
    'dachshund puppies for sale',
    'miniature dachshund puppies for sale',
    'AKC dachshund puppies for sale',
    'English cream dachshund puppies for sale',
    'dapple dachshund puppies for sale',
    'longhaired dachshunds for sale',
    'USDA licensed dachshund breeder',
    'ethical dachshund breeding',
    'flight nanny puppy delivery',
    'IVDD screened dachshund puppies',
  ],
  authors: [{ name: 'Royal Crown Dachshunds USA' }],
  openGraph: {
    title: 'Dachshund Puppies for Sale | Royal Crown Dachshunds USA',
    description:
      'Health-tested AKC Dachshund puppies for sale with 10-year genetic guarantees and white-glove in-cabin flight nanny delivery to all 50 US states.',
    url: siteUrl,
    siteName: 'Royal Crown Dachshunds',
    images: [
      {
        url: '/images/google-featured.jpg',
        width: 1200,
        height: 675,
        alt: 'AKC Dachshund puppies for sale at Royal Crown Dachshunds in Texas Hill Country',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Dachshund Puppies for Sale | Royal Crown Dachshunds USA',
    description:
      'Health-tested AKC Dachshund puppies for sale with 10-year genetic guarantees and nationwide flight nanny delivery.',
    images: ['/images/google-featured.jpg'],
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

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${siteUrl}/#website`,
        url: siteUrl,
        name: 'Royal Crown Dachshunds',
        description:
          'Health-tested AKC Dachshund puppies for sale across the USA. USDA-licensed & AKC Bred with H.E.A.R.T. preservation breeder.',
        primaryImageOfPage: {
          '@type': 'ImageObject',
          url: `${siteUrl}/images/google-featured.jpg`,
          width: 1200,
          height: 675,
        },
      },
      {
        '@type': 'LocalBusiness',
        '@id': `${siteUrl}/#organization`,
        name: 'Royal Crown Dachshunds USA',
        url: siteUrl,
        logo: {
          '@type': 'ImageObject',
          url: `${siteUrl}/images/site-icon.jpg`,
          width: 512,
          height: 512,
        },
        image: [
          `${siteUrl}/images/google-featured.jpg`,
          `${siteUrl}/images/estate.jpg`,
        ],
        description:
          'Premier USDA-licensed and AKC Bred with H.E.A.R.T. breeder offering health-tested Miniature and Standard Dachshund puppies for sale from our Texas Hill Country and Ohio Valley estates.',
        telephone: '+1-800-555-3694',
        email: 'concierge@royalcrowndachshunds.com',
        priceRange: '$$$$',
        address: {
          '@type': 'PostalAddress',
          streetAddress: '4820 Royal Crown Way',
          addressLocality: 'Fredericksburg',
          addressRegion: 'TX',
          postalCode: '78624',
          addressCountry: 'US',
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: 30.2752,
          longitude: -98.8719,
        },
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
            ],
            opens: '09:00',
            closes: '18:00',
          },
        ],
        hasCertification: [
          'USDA Class A Breeder License #74-A-1892',
          'AKC Bred with H.E.A.R.T. Certified',
          'OFA Certified Canine Health Information Center (CHIC)',
        ],
      },
    ],
  };

  return (
    <html lang="en" className={`${playfair.variable} ${plusJakarta.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#2D241E] antialiased overflow-x-hidden">
        <Navbar />
        <main className="flex-1 overflow-x-hidden">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
