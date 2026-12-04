import type { Metadata } from 'next';
import PageBreadcrumb from '@/components/PageBreadcrumb';
import ShippingPolicy from '@/components/ShippingPolicy';

export const metadata: Metadata = {
  title: 'Safe Transport & Flight Nanny Delivery | Royal Crown Dachshunds',
  description:
    'In-cabin Flight Nanny delivery across all 50 US states, climate-controlled ground courier, and state shipping rate estimator.',
};

export default function ShippingPage() {
  return (
    <>
      <PageBreadcrumb items={[{ label: 'Safe Transport & Delivery' }]} />
      <ShippingPolicy />
    </>
  );
}
