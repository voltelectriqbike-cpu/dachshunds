'use client';

import { ShieldCheck, Award, Heart, Phone, Mail, ArrowUp } from 'lucide-react';

interface FooterProps {
  onNavigate: (id: string) => void;
  onOpenReservation: () => void;
}

export default function Footer({ onNavigate, onOpenReservation }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#21130B] text-[#D8CEBE] text-xs pt-16 pb-12 border-t border-[#3D281B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#3D281B]">
          {/* Brand info */}
          <div className="lg:col-span-5 space-y-4">
            <h3 className="font-serif font-bold text-2xl text-white tracking-tight">
              Von Heritage Dachshunds
            </h3>
            <p className="text-xs text-[#A8988B] leading-relaxed max-w-sm">
              America&apos;s premier preservation Dachshund estate. Dedicated to sound spinal structure, gentle lap temperament, and ethical breeding standards backed by a 10-year genetic health guarantee.
            </p>

            <div className="pt-2 flex flex-wrap gap-4 text-xs text-[#E5D7C4]">
              <div className="flex items-center gap-1.5">
                <Award className="w-4 h-4 text-[#D4AF37]" />
                <span>USDA Class A Licensed #74-A-1892</span>
              </div>
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#4E9F3D]" />
                <span>AKC Bred with H.E.A.R.T.</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-serif font-semibold text-sm text-white uppercase tracking-wider text-[11px]">
              Explore
            </h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => onNavigate('puppies')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Available Puppies
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('adoption')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Adoption Process
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('about')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Our Philosophy & Land
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('shipping')}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Flight Nanny Transport
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenReservation}
                  className="hover:text-white transition-colors cursor-pointer text-left text-[#D4AF37]"
                >
                  Reservation Portal
                </button>
              </li>
            </ul>
          </div>

          {/* Coats & Varieties */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-serif font-semibold text-sm text-white uppercase tracking-wider text-[11px]">
              Our Breeds
            </h4>
            <ul className="space-y-1.5 text-[#A8988B]">
              <li>Smooth Coat (Shorthair)</li>
              <li>English Cream Longhaired</li>
              <li>Miniature Wirehaired</li>
              <li>Silver & Chocolate Dapples</li>
              <li>Clear & Shaded Reds</li>
              <li>Standard & Miniature</li>
            </ul>
          </div>

          {/* Contact Direct */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-serif font-semibold text-sm text-white uppercase tracking-wider text-[11px]">
              National Concierge
            </h4>
            <div className="space-y-2 text-[#A8988B]">
              <p>Fredericksburg, Texas · Wooster, Ohio</p>
              <p>
                <a
                  href="tel:18005553694"
                  className="text-white hover:text-[#D4AF37] transition-colors font-medium flex items-center gap-1.5"
                >
                  <Phone className="w-3.5 h-3.5 text-[#D4AF37]" />
                  (800) 555-DOXIE
                </a>
              </p>
              <p>
                <a
                  href="mailto:concierge@vonheritagedachshunds.com"
                  className="text-white hover:text-[#D4AF37] transition-colors flex items-center gap-1.5"
                >
                  <Mail className="w-3.5 h-3.5 text-[#D4AF37]" />
                  concierge@vonheritagedachshunds.com
                </a>
              </p>
              <div className="pt-2">
                <button
                  onClick={onOpenReservation}
                  className="w-full py-2 bg-[#D4AF37] hover:bg-[#C5A059] text-[#21130B] font-semibold rounded text-xs transition-colors cursor-pointer"
                >
                  Reserve Puppy ($500 Deposit)
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Strip */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#8C7667]">
          <div>
            &copy; {new Date().getFullYear()} Von Heritage Dachshunds USA. All rights reserved. Registered USDA Class A Breeder #74-A-1892.
          </div>
          <div className="flex items-center gap-6">
            <span>Spay/Neuter Companion Agreement</span>
            <span>10-Year Genetic Warranty</span>
            <button
              onClick={scrollToTop}
              className="flex items-center gap-1 text-[#D8CEBE] hover:text-white transition-colors cursor-pointer"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
