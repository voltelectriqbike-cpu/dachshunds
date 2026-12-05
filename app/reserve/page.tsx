import { Suspense } from 'react';
import type { Metadata } from 'next';
import PageBreadcrumb from '@/components/PageBreadcrumb';
import ReservationCheckout from '@/components/ReservationCheckout';

import { buildPageMetadata } from '@/lib/seoMetadata';

export const metadata: Metadata = buildPageMetadata({
  title: 'Buy & Reserve a Mini Dachshund | $500 Deposit Today',
  description:
    'Reserve an available AKC Dachshund puppy or join our priority waitlist with a $500 refundable deposit. Accepts Card, Chime, Apple Pay & Bank Transfer.',
  canonicalPath: '/reserve',
});

export default function ReservePage() {
  return (
    <>
      <PageBreadcrumb items={[{ label: 'Reserve a Puppy' }]} />
      <Suspense fallback={<div className="py-20 text-center text-sm text-[#5A493D]">Loading reservation checkout...</div>}>
        <ReservationCheckout />
      </Suspense>
    </>
  );
}
