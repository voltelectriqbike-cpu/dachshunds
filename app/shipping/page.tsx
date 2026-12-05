import { Suspense } from 'react';
import type { Metadata } from 'next';
import PageBreadcrumb from '@/components/PageBreadcrumb';
import ShippingPolicy from '@/components/ShippingPolicy';

import { buildPageMetadata } from '@/lib/seoMetadata';

export const revalidate = 3600;

export const metadata: Metadata = buildPageMetadata({
  title: '50-State Dachshund Delivery | In-Cabin Flight Nanny',
  description:
    'Check live puppy delivery rates for all 50 US states. Safe in-cabin Flight Nanny, ground courier, or TX/OH Estate VIP Pickup ($150–$250).',
  canonicalPath: '/shipping',
});

export default function ShippingPage() {
  return (
    <>
      <PageBreadcrumb items={[{ label: 'Safe Transport & Delivery' }]} />
      <Suspense fallback={<div className="py-20 text-center text-sm text-[#5A493D]">Loading state delivery estimator...</div>}>
        <ShippingPolicy />
      </Suspense>
    </>
  );
}
