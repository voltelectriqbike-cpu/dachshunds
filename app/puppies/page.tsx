import { Suspense } from 'react';
import type { Metadata } from 'next';
import PageBreadcrumb from '@/components/PageBreadcrumb';
import PuppyCatalog from '@/components/PuppyCatalog';

export const metadata: Metadata = {
  title: 'Available Dachshund Puppies | Royal Crown Dachshunds',
  description:
    'Browse AKC-registered miniature and standard Dachshund puppies available for adoption. Filter by smooth, longhaired, or wirehaired coats.',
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
