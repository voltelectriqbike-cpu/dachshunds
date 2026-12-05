'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ShieldCheck, Award, Phone, Mail, ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#21130B] text-[#D8CEBE] text-xs pt-16 pb-12 border-t border-[#3D281B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#3D281B]">
          {/* Brand info */}
          <div className="lg:col-span-5 space-y-4">
            <Link href="/" className="inline-flex items-center gap-3.5 group">
              <Image
                src="/images/site-icon.jpg"
                alt="Royal Crown Dachshunds Crest Logo"
                width={48}
                height={48}
                className="w-12 h-12 rounded-xl object-cover border border-[#D4AF37]/40 shrink-0"
                referrerPolicy="no-referrer"
              />
              <div>
                <h3 className="font-serif font-bold text-2xl text-white tracking-tight group-hover:text-[#D4AF37] transition-colors">
                  Royal Crown Dachshunds
                </h3>
                <span className="block text-[11px] font-medium text-[#D4AF37] tracking-wide mt-0.5">
                  AKC Dachshund Puppies for Sale Across All 50 States
                </span>
              </div>
            </Link>
            <p className="text-xs text-[#A8988B] leading-relaxed max-w-sm">
              America&apos;s premier preservation estate offering health-tested AKC Miniature and Standard Dachshund puppies for sale. Bred for sound spinal structure, gentle lap temperament, and backed by a 10-year genetic health guarantee.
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
                <Link href="/" className="hover:text-white transition-colors block">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/puppies" className="hover:text-white transition-colors block">
                  Available Puppies
                </Link>
              </li>
              <li>
                <Link href="/puppies/near-me" className="hover:text-white transition-colors block">
                  Puppies Near Me (50 States)
                </Link>
              </li>
              <li>
                <Link href="/adoption" className="hover:text-white transition-colors block">
                  Adoption Process
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition-colors block">
                  Our Philosophy &amp; Land
                </Link>
              </li>
              <li>
                <Link href="/shipping" className="hover:text-white transition-colors block">
                  Flight Nanny Transport
                </Link>
              </li>
              <li>
                <Link href="/guides" className="hover:text-white transition-colors block">
                  Care &amp; Breed Guides
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-white transition-colors block">
                  Breeder &amp; Adoption FAQ
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors block">
                  Contact &amp; Estate Visits
                </Link>
              </li>
              <li>
                <Link href="/reserve" className="hover:text-white transition-colors block text-[#D4AF37]">
                  Reservation Portal
                </Link>
              </li>
            </ul>
          </div>

          {/* Coats & Varieties (Dedicated SEO Silo Links) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-serif font-semibold text-sm text-white uppercase tracking-wider text-[11px]">
              Shop by Variety
            </h4>
            <ul className="space-y-2 text-[#A8988B]">
              <li>
                <Link href="/coats/smooth-coat-dachshund" className="hover:text-white transition-colors block">
                  Smooth Coat (Shorthair)
                </Link>
              </li>
              <li>
                <Link href="/coats/long-haired-dachshund" className="hover:text-white transition-colors block">
                  Longhaired Miniatures
                </Link>
              </li>
              <li>
                <Link href="/coats/english-cream-dachshund" className="hover:text-white transition-colors block">
                  English Cream Longhaired
                </Link>
              </li>
              <li>
                <Link href="/coats/wirehaired-dachshund" className="hover:text-white transition-colors block">
                  Miniature Wirehaired
                </Link>
              </li>
              <li>
                <Link href="/coats/dapple-dachshund" className="hover:text-white transition-colors block">
                  Silver &amp; Chocolate Dapples
                </Link>
              </li>
              <li>
                <Link href="/coats/piebald-dachshund" className="hover:text-white transition-colors block">
                  Piebald &amp; Brindle Lines
                </Link>
              </li>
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
                  href="mailto:concierge@royalcrowndachshunds.com"
                  className="text-white hover:text-[#D4AF37] transition-colors flex items-center gap-1.5"
                >
                  <Mail className="w-3.5 h-3.5 text-[#D4AF37]" />
                  concierge@royalcrowndachshunds.com
                </a>
              </p>
              <div className="pt-2">
                <Link
                  href="/reserve"
                  className="block w-full py-2 text-center bg-[#D4AF37] hover:bg-[#C5A059] text-[#21130B] font-semibold rounded text-xs transition-colors"
                >
                  Reserve Puppy ($500 Deposit)
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Strip */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#8C7667]">
          <div>
            &copy; {new Date().getFullYear()} Royal Crown Dachshunds USA. All rights reserved. Registered USDA Class A Breeder #74-A-1892.
          </div>
          <div className="flex items-center gap-6">
            <Link href="/adoption" className="hover:text-white transition-colors">
              Spay/Neuter Companion Agreement
            </Link>
            <Link href="/about" className="hover:text-white transition-colors">
              10-Year Genetic Warranty
            </Link>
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
