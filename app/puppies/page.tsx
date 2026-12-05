import { Suspense } from 'react';
import type { Metadata } from 'next';
import PageBreadcrumb from '@/components/PageBreadcrumb';
import PuppyCatalog from '@/components/PuppyCatalog';

export const metadata: Metadata = {
  title: 'Dachshund Puppies for Sale | Browse Available Puppies | Royal Crown Dachshunds',
  description:
    'Browse AKC-registered miniature and standard Dachshund puppies for sale. Filter by smooth, longhaired, or wirehaired coats.',
  alternates: {
    canonical: '/puppies',
  },
  openGraph: {
    url: '/puppies',
  },
};

export default function PuppiesPage() {
  return (
    <>
      <PageBreadcrumb items={[{ label: 'Available Puppies' }]} />
      <Suspense fallback={<div className="py-20 text-center text-sm text-[#5A493D]">Loading available puppies...</div>}>
        <PuppyCatalog />
      </Suspense>
    </>
  );
}
