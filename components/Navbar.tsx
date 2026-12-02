'use client';

import { useState } from 'react';
import { Menu, X, ShieldCheck, HeartHandshake, Phone } from 'lucide-react';

interface NavbarProps {
  onNavigate: (sectionId: string) => void;
  onOpenReservation: () => void;
  activeSection?: string;
}

export default function Navbar({
  onNavigate,
  onOpenReservation,
  activeSection = 'home',
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (id: string) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <>
      {/* Top Notification / Trust Micro-Banner */}
      <div className="bg-[#2D1B11] text-[#EFE6DC] text-xs py-2 px-4 border-b border-[#3D281B] tracking-wide">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-1 text-center sm:text-left">
          <div className="flex items-center gap-2 justify-center">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
            <span>USDA Licensed Class A Breeder #74-A-1892</span>
            <span className="hidden md:inline text-[#8C7667]">·</span>
            <span className="hidden md:inline">AKC Bred with H.E.A.R.T. Certified</span>
            <span className="hidden md:inline text-[#8C7667]">·</span>
            <span className="hidden md:inline">10-Year Genetic Health Warranty</span>
          </div>
          <div className="flex items-center gap-4 text-xs font-medium">
            <a
              href="tel:18005553694"
              className="flex items-center gap-1.5 hover:text-[#D4AF37] transition-colors"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>(800) 555-DOXIE</span>
            </a>
            <span className="text-[#8C7667]">|</span>
            <span className="text-[#C5A059]">Nationwide In-Cabin Flight Nanny</span>
          </div>
        </div>
      </div>

      {/* Main Top Bar following Top Bar Contract (§2) */}
      <header className="sticky top-0 z-40 bg-[#FAF8F5]/95 backdrop-blur-md border-b border-[#E8DFD3] transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-8">
          {/* Zone 1: Brand title, single line wordmark */}
          <button
            onClick={() => handleNavClick('home')}
            className="text-left group cursor-pointer focus:outline-none"
          >
            <span className="text-xl sm:text-2xl font-serif font-bold tracking-tight text-[#2D1B11] group-hover:text-[#8B4513] transition-colors whitespace-nowrap shrink-0 block">
              Von Heritage Dachshunds
            </span>
          </button>

          {/* Zone 2: Clean single-line nav links */}
          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#4A3B32]">
            <button
              onClick={() => handleNavClick('puppies')}
              className={`hover:text-[#2D1B11] hover:underline underline-offset-8 transition-colors whitespace-nowrap shrink-0 ${
                activeSection === 'puppies' ? 'text-[#2D1B11] font-semibold underline' : ''
              }`}
            >
              Available Puppies
            </button>
            <button
              onClick={() => handleNavClick('adoption')}
              className={`hover:text-[#2D1B11] hover:underline underline-offset-8 transition-colors whitespace-nowrap shrink-0 ${
                activeSection === 'adoption' ? 'text-[#2D1B11] font-semibold underline' : ''
              }`}
            >
              Adoption Process
            </button>
            <button
              onClick={() => handleNavClick('about')}
              className={`hover:text-[#2D1B11] hover:underline underline-offset-8 transition-colors whitespace-nowrap shrink-0 ${
                activeSection === 'about' ? 'text-[#2D1B11] font-semibold underline' : ''
              }`}
            >
              About Us
            </button>
            <button
              onClick={() => handleNavClick('shipping')}
              className={`hover:text-[#2D1B11] hover:underline underline-offset-8 transition-colors whitespace-nowrap shrink-0 ${
                activeSection === 'shipping' ? 'text-[#2D1B11] font-semibold underline' : ''
              }`}
            >
              Safe Transport
            </button>
            <button
              onClick={() => handleNavClick('contact')}
              className={`hover:text-[#2D1B11] hover:underline underline-offset-8 transition-colors whitespace-nowrap shrink-0 ${
                activeSection === 'contact' ? 'text-[#2D1B11] font-semibold underline' : ''
              }`}
            >
              Contact
            </button>
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={onOpenReservation}
              className="px-5 py-2.5 text-xs sm:text-sm font-semibold text-white bg-[#2D1B11] rounded-md hover:bg-[#4A2E1B] transition-colors shadow-sm whitespace-nowrap shrink-0 cursor-pointer"
            >
              Reserve a Puppy
            </button>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
              className="lg:hidden p-2 text-[#2D1B11] hover:text-[#8B4513] focus:outline-none"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile menu dropdown */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-[#E8DFD3] bg-[#FAF8F5] px-6 py-6 space-y-4 shadow-lg animate-in slide-in-from-top duration-200">
            <div className="flex flex-col space-y-3 text-base font-medium text-[#4A3B32]">
              <button
                onClick={() => handleNavClick('puppies')}
                className="text-left py-2 hover:text-[#2D1B11] transition-colors border-b border-[#F0E6D8]"
              >
                Available Puppies (6 Ready Now)
              </button>
              <button
                onClick={() => handleNavClick('adoption')}
                className="text-left py-2 hover:text-[#2D1B11] transition-colors border-b border-[#F0E6D8]"
              >
                Adoption Process & Checklist
              </button>
              <button
                onClick={() => handleNavClick('about')}
                className="text-left py-2 hover:text-[#2D1B11] transition-colors border-b border-[#F0E6D8]"
              >
                About Our Texas & Ohio Estates
              </button>
              <button
                onClick={() => handleNavClick('shipping')}
                className="text-left py-2 hover:text-[#2D1B11] transition-colors border-b border-[#F0E6D8]"
              >
                Safe Flight Nanny & Delivery
              </button>
              <button
                onClick={() => handleNavClick('contact')}
                className="text-left py-2 hover:text-[#2D1B11] transition-colors"
              >
                Contact & Estate Visiting Policy
              </button>
            </div>
            <div className="pt-2">
              <button
                onClick={() => {
                  onOpenReservation();
                  setMobileMenuOpen(false);
                }}
                className="w-full py-3 text-center text-sm font-semibold text-white bg-[#2D1B11] rounded-md hover:bg-[#4A2E1B] transition-colors shadow-sm"
              >
                Reserve Puppy or Join Waitlist
              </button>
            </div>
            <div className="pt-2 text-xs text-[#7A6A5E] text-center flex items-center justify-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#2D5A27]" />
              <span>USDA Licensed & AKC Bred with H.E.A.R.T.</span>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
