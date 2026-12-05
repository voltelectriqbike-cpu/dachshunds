import type { Metadata } from 'next';
import PageBreadcrumb from '@/components/PageBreadcrumb';
import AdoptionProcess from '@/components/AdoptionProcess';

export const metadata: Metadata = {
  title: 'Adoption Process & Upcoming Litters | Royal Crown Dachshunds',
  description:
    'Learn our 5-step adoption process, Puppy Culture enrichment, welcome kit, and view upcoming 2027 planned Dachshund litters.',
  alternates: {
    canonical: '/adoption',
  },
  openGraph: {
    url: '/adoption',
  },
};

export default function AdoptionPage() {
  return (
    <>
      <PageBreadcrumb items={[{ label: 'Adoption Process' }]} />
      <AdoptionProcess />
    </>
  );
}
