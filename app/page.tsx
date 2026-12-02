'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import TrustBar from '@/components/TrustBar';
import PuppyCatalog from '@/components/PuppyCatalog';
import PuppyDetailModal from '@/components/PuppyDetailModal';
import ReservationPortal from '@/components/ReservationPortal';
import AdoptionProcess from '@/components/AdoptionProcess';
import AboutUs from '@/components/AboutUs';
import ShippingPolicy from '@/components/ShippingPolicy';
import Testimonials from '@/components/Testimonials';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import { Puppy, PUPPIES_DATA } from '@/lib/puppyData';

export default function HomePage() {
  const [selectedPuppyForDetail, setSelectedPuppyForDetail] = useState<Puppy | null>(null);
  const [selectedPuppyForReserve, setSelectedPuppyForReserve] = useState<Puppy | null>(null);
  const [isReservationOpen, setIsReservationOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    if (sectionId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const elem = document.getElementById(sectionId);
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenReservation = (puppy?: Puppy) => {
    if (puppy) {
      setSelectedPuppyForReserve(puppy);
    } else {
      setSelectedPuppyForReserve(PUPPIES_DATA[0]);
    }
    setIsReservationOpen(true);
  };

  const handleReserveFromDetail = (puppy: Puppy) => {
    setSelectedPuppyForDetail(null);
    setSelectedPuppyForReserve(puppy);
    setIsReservationOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#2D241E]">
      {/* 1. Header & Navigation (Top Bar Contract) */}
      <Navbar
        onNavigate={scrollToSection}
        onOpenReservation={() => handleOpenReservation()}
        activeSection={activeSection}
      />

      <main className="flex-1">
        {/* 2. Hero Section with 3-Slide Revolution Slider */}
        <Hero
          onBrowsePuppies={() => scrollToSection('puppies')}
          onAdoptionProcess={() => scrollToSection('adoption')}
          onOpenReservation={() => handleOpenReservation()}
        />

        {/* 3. Key Assurances & Certifications Strip */}
        <TrustBar />

        {/* 4. Shop / Available Puppies Filterable Catalog */}
        <PuppyCatalog
          onSelectPuppy={(puppy) => setSelectedPuppyForDetail(puppy)}
          onReservePuppy={(puppy) => handleOpenReservation(puppy)}
        />

        {/* 4. Adoption Process Step-by-Step */}
        <AdoptionProcess
          onStartApplication={() => handleOpenReservation()}
        />

        {/* 5. About Us: Philosophy, Standards, Team */}
        <AboutUs
          onExploreAvailable={() => scrollToSection('puppies')}
        />

        {/* 6. Shipping Policy & Safe Transport */}
        <ShippingPolicy
          onReserveWithShipping={() => handleOpenReservation()}
        />

        {/* 7. Adopter Testimonials & Veterinary Endorsements */}
        <Testimonials />

        {/* 8. Contact Us Section */}
        <ContactSection />
      </main>

      {/* 9. Footer */}
      <Footer
        onNavigate={scrollToSection}
        onOpenReservation={() => handleOpenReservation()}
      />

      {/* Interactive Detail Dossier Modal */}
      <PuppyDetailModal
        key={selectedPuppyForDetail?.id || 'none'}
        puppy={selectedPuppyForDetail}
        onClose={() => setSelectedPuppyForDetail(null)}
        onReserve={handleReserveFromDetail}
      />

      {/* Interactive Multi-Step Reservation Portal & Deposit Checkout */}
      <ReservationPortal
        key={selectedPuppyForReserve?.id || (isReservationOpen ? 'open' : 'closed')}
        isOpen={isReservationOpen}
        initialPuppy={selectedPuppyForReserve}
        onClose={() => {
          setIsReservationOpen(false);
          setSelectedPuppyForReserve(null);
        }}
      />
    </div>
  );
}
