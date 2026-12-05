import { Suspense } from 'react';
import type { Metadata } from 'next';
import PageBreadcrumb from '@/components/PageBreadcrumb';
import ShippingPolicy from '@/components/ShippingPolicy';

export const metadata: Metadata = {
  title: 'Safe Transport & Flight Nanny Delivery | Royal Crown Dachshunds',
  description:
    'In-cabin Flight Nanny delivery across all 50 US states, climate-controlled ground courier, and state shipping rate estimator.',
  alternates: {
    canonical: '/shipping',
  },
  openGraph: {
    url: '/shipping',
  },
};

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
