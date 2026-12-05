import { Suspense } from 'react';
import type { Metadata } from 'next';
import PageBreadcrumb from '@/components/PageBreadcrumb';
import ReservationCheckout from '@/components/ReservationCheckout';

export const metadata: Metadata = {
  title: 'Reserve a Puppy & Deposit Checkout | Royal Crown Dachshunds',
  description:
    'Complete your $500 reservation deposit for an available Dachshund puppy or join our priority waitlist for upcoming 2027 litters.',
  alternates: {
    canonical: '/reserve',
  },
  openGraph: {
    url: '/reserve',
  },
};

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
