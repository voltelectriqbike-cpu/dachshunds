import { Suspense } from 'react';
import type { Metadata } from 'next';
import PageBreadcrumb from '@/components/PageBreadcrumb';
import PuppyCatalog from '@/components/PuppyCatalog';
import JsonLd from '@/components/JsonLd';
import { FAQ_ITEMS, PUPPIES_DATA } from '@/lib/puppyData';
import { buildPageMetadata } from '@/lib/seoMetadata';
import {
  generateBreadcrumbSchema,
  generateCollectionSchema,
  generateFaqSchema,
  wrapSchemaGraph,
} from '@/lib/schemaGenerator';

export const revalidate = 3600;

export const metadata: Metadata = buildPageMetadata({
  title: 'Dachshund Puppies for Sale | Buy Mini & Standard Today',
  description:
    'Buy AKC mini and standard Dachshund puppies for sale. Smooth, English Cream Longhaired, Silver Dapple & Wirehaired with 10-year warranty & USA delivery.',
  canonicalPath: '/puppies',
});

export default function PuppiesPage() {
  const jsonLd = wrapSchemaGraph([
    generateCollectionSchema({
      name: 'Available AKC Dachshund Puppies for Sale',
      description:
        'Browse 15 available health-tested Miniature and Standard Dachshund puppies ready for placement across all 50 US states.',
      path: '/puppies',
      puppies: PUPPIES_DATA,
    }),
    generateFaqSchema(
      FAQ_ITEMS.slice(0, 4).map((f) => ({
        question: f.question,
        answer: f.answer,
      }))
    ),
    generateBreadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Dachshund Puppies for Sale', path: '/puppies' },
    ]),
  ]);

  return (
    <>
      <JsonLd data={jsonLd} />
      <PageBreadcrumb items={[{ label: 'Available Puppies' }]} />
      <Suspense fallback={<div className="py-20 text-center text-sm text-[#5A493D]">Loading available puppies...</div>}>
        <PuppyCatalog />
      </Suspense>
    </>
  );
}
