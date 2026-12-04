import type { Metadata, Viewport } from 'next';
import { Playfair_Display, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const playfair = Playfair_Display({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-serif',
  weight: ['400', '600', '700', '800'],
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-sans',
  weight: ['400', '500', '600', '700'],
});

const siteUrl = process.env.APP_URL || 'https://royalcrowndachshunds.com';

export const viewport: Viewport = {
  themeColor: '#FAF8F5',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  title: 'Royal Crown Dachshunds | Premium Dachshund Puppies & Adoption USA',
  description:
    'Premier USDA-licensed & AKC Bred with H.E.A.R.T. Dachshund breeder in the USA. Champion lineage miniature & standard Dachshunds with 10-year genetic health guarantees.',
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: [
      { url: '/icon.jpg', type: 'image/jpeg' },
      { url: '/images/site-icon.jpg', type: 'image/jpeg' },
    ],
    shortcut: ['/images/site-icon.jpg'],
    apple: [{ url: '/apple-icon.jpg', type: 'image/jpeg' }],
  },
  keywords: [
    'Dachshund puppies USA',
    'Miniature Dachshund adoption',
    'English cream dachshund puppies',
    'Dapple dachshund breeder',
    'Longhaired dachshunds for sale',
    'USDA licensed dachshund breeder',
    'Ethical Dachshund breeding',
    'AKC registered dachshund puppies',
    'Flight nanny puppy delivery',
    'IVDD screened dachshund puppies',
  ],
  authors: [{ name: 'Royal Crown Dachshunds USA' }],
  openGraph: {
    title: 'Royal Crown Dachshunds | Premier American Dachshund Adoption',
    description:
      'Ethically raised, health-tested AKC Dachshund puppies with 10-year genetic guarantees. Safe nationwide flight nanny delivery across the USA.',
    url: siteUrl,
    siteName: 'Royal Crown Dachshunds',
    images: [
      {
        url: '/images/google-featured.jpg',
        width: 1200,
        height: 675,
        alt: 'Royal Crown Dachshunds — Miniature Shaded Red and English Cream Dachshund puppies resting in Texas Hill Country estate',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Royal Crown Dachshunds | Premier Dachshund Adoption USA',
    description:
      'Ethically raised AKC Dachshund puppies with 10-year genetic guarantees and white-glove flight nanny delivery.',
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
          'Premier USDA-licensed & AKC Bred with H.E.A.R.T. Dachshund breeder in the USA.',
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
          'Premier USDA-licensed and AKC Bred with H.E.A.R.T. Dachshund breeding program operating in Texas Hill Country and Ohio Valley, USA.',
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
      {
        '@type': 'FAQPage',
        '@id': `${siteUrl}/#faq`,
        mainEntity: [
          {
            '@type': 'Question',
            name: 'How does nationwide flight nanny puppy delivery work?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Our certified flight nannies hand-carry your Dachshund puppy inside the temperature-controlled passenger cabin on commercial flights directly to your nearest major airport, providing updates throughout travel until personal handoff.',
            },
          },
          {
            '@type': 'Question',
            name: 'What health screenings do your Dachshund parent dogs undergo?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'All breeding parents are screened for PRA-cord1 (Progressive Retinal Atrophy), CDDY/CDPA with IVDD risk mutations, OFA Patellas, OFA Cardiac, and annual CAER ophthalmologist eye exams, backed by our 10-year genetic health guarantee.',
            },
          },
          {
            '@type': 'Question',
            name: 'What is included in the puppy adoption package?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Every puppy arrives with AKC registration papers, 10-year genetic health guarantee, complete microchip registration, age-appropriate DHPP vaccines, deworming records, state veterinary health certificate, scent blanket from littermates, high-protein transition food, and lifetime breeder advisory support.',
            },
          },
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
      <body className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#2D241E] antialiased">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
