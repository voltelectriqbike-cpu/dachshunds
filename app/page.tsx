import type { Metadata } from 'next';
import dynamic from 'next/dynamic';
import Hero from '@/components/Hero';
import TrustBar from '@/components/TrustBar';
import { FAQ_ITEMS } from '@/lib/puppyData';

const HomeShowcase = dynamic(() => import('@/components/HomeShowcase'));
const Testimonials = dynamic(() => import('@/components/Testimonials'));
const FAQSection = dynamic(() => import('@/components/FAQSection'));

export const revalidate = 3600;

export const metadata: Metadata = {
  alternates: {
    canonical: '/',
  },
  openGraph: {
    url: '/',
  },
};

export default function HomePage() {
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ_ITEMS.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <Hero />
      <TrustBar />
      <HomeShowcase />
      <Testimonials />
      <FAQSection />
    </>
  );
}
