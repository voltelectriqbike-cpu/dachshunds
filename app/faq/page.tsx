import type { Metadata } from 'next';
import PageBreadcrumb from '@/components/PageBreadcrumb';
import FAQSection from '@/components/FAQSection';
import { FAQ_ITEMS } from '@/lib/puppyData';
import { buildPageMetadata } from '@/lib/seoMetadata';
import {
  generateBreadcrumbSchema,
  generateFaqSchema,
  wrapSchemaGraph,
} from '@/lib/schemaGenerator';
import JsonLd from '@/components/JsonLd';

export const revalidate = 3600;

export const metadata: Metadata = buildPageMetadata({
  title: 'Dachshund Breeder FAQ | Health, Cost & Delivery',
  description:
    'Answers on miniature Dachshund pricing, IVDD & PRA screening, 10-year warranty, shedding, lifespan, and 50-state flight nanny puppy delivery.',
  canonicalPath: '/faq',
});

export default function FAQPage() {
  const jsonLd = wrapSchemaGraph([
    generateFaqSchema(
      FAQ_ITEMS.map((item) => ({
        question: item.question,
        answer: item.answer,
      }))
    ),
    generateBreadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Frequently Asked Questions', path: '/faq' },
    ]),
  ]);

  return (
    <>
      <JsonLd data={jsonLd} />
      <PageBreadcrumb items={[{ label: 'Frequently Asked Questions' }]} />
      <FAQSection />
    </>
  );
}
