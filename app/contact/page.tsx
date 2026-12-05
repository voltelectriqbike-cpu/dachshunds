import { Suspense } from 'react';
import type { Metadata } from 'next';
import PageBreadcrumb from '@/components/PageBreadcrumb';
import ContactSection from '@/components/ContactSection';

export const metadata: Metadata = {
  title: 'Contact & Estate Visits | Royal Crown Dachshunds',
  description:
    'Connect with our adoption specialists or schedule a private visit to our Texas Hill Country or Ohio Valley Dachshund estates.',
  alternates: {
    canonical: '/contact',
  },
  openGraph: {
    url: '/contact',
  },
};

export default function ContactPage() {
  return (
    <>
      <PageBreadcrumb items={[{ label: 'Contact Us' }]} />
      <Suspense fallback={<div className="py-20 text-center text-sm text-[#5A493D]">Loading concierge form...</div>}>
        <ContactSection />
      </Suspense>
    </>
  );
}
