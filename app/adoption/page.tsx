import type { Metadata } from 'next';
import PageBreadcrumb from '@/components/PageBreadcrumb';
import AdoptionProcess from '@/components/AdoptionProcess';

import { buildPageMetadata } from '@/lib/seoMetadata';

export const revalidate = 3600;

export const metadata: Metadata = buildPageMetadata({
  title: 'Dachshund Adoption & 2027 Litters | Reserve Today',
  description:
    'Review our 5-step AKC Dachshund adoption process, Puppy Culture socialization, 10-year health warranty, and reserve upcoming 2027 planned litters.',
  canonicalPath: '/adoption',
});

export default function AdoptionPage() {
  return (
    <>
      <PageBreadcrumb items={[{ label: 'Adoption Process' }]} />
      <AdoptionProcess />
    </>
  );
}
