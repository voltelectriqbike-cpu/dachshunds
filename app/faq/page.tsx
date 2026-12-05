import type { Metadata } from 'next';
import PageBreadcrumb from '@/components/PageBreadcrumb';
import FAQSection from '@/components/FAQSection';
import { FAQ_ITEMS } from '@/lib/puppyData';

export const metadata: Metadata = {
  title: 'Dachshund Breeder FAQ | Health, Pricing & 50-State Delivery | Royal Crown Dachshunds',
  description:
    'Answers on AKC Miniature Dachshund pricing, IVDD & PRA genetic screening, 10-year health warranty, and nationwide in-cabin flight nanny puppy delivery.',
  alternates: {
    canonical: '/faq',
  },
  openGraph: {
    url: '/faq',
  },
};

export default function FAQPage() {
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
      <PageBreadcrumb items={[{ label: 'Frequently Asked Questions' }]} />
      <FAQSection />
    </>
  );
}
