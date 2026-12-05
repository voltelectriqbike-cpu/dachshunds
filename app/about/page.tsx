import type { Metadata } from 'next';
import PageBreadcrumb from '@/components/PageBreadcrumb';
import AboutUs from '@/components/AboutUs';
import Testimonials from '@/components/Testimonials';

export const metadata: Metadata = {
  title: 'About Us & Estates | Royal Crown Dachshunds',
  description:
    'Discover 15 years of ethical Dachshund preservation breeding at our Texas Hill Country and Ohio Valley estates.',
  alternates: {
    canonical: '/about',
  },
  openGraph: {
    url: '/about',
  },
};

export default function AboutPage() {
  return (
    <>
      <PageBreadcrumb items={[{ label: 'About Us' }]} />
      <AboutUs />
      <Testimonials />
    </>
  );
}
