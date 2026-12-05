'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Image from 'next/image';
import { Menu, X, Phone } from 'lucide-react';

const MobileNavDrawer = dynamic(() => import('@/components/MobileNavDrawer'), {
  ssr: false,
});

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/puppies', label: 'Available Puppies' },
    { href: '/adoption', label: 'Adoption' },
    { href: '/about', label: 'About Us' },
    { href: '/shipping', label: 'Transport' },
    { href: '/contact', label: 'Contact' },
  ];

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      {/* Top Notification / Trust Micro-Banner */}
      <div className="bg-[#2D1B11] text-[#EFE6DC] text-xs py-2 px-4 sm:px-6 lg:px-8 border-b border-[#3D281B] tracking-wide">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-1 text-center sm:text-left">
          <div className="flex items-center gap-2 justify-center flex-wrap">
            <span>USDA Licensed Class A Breeder #74-A-1892</span>
            <span className="hidden md:inline text-[#8C7667]">·</span>
            <span className="hidden md:inline">AKC Bred with H.E.A.R.T. Certified</span>
            <span className="hidden md:inline text-[#8C7667]">·</span>
            <span className="hidden md:inline">10-Year Genetic Health Warranty</span>
          </div>
          <div className="flex items-center gap-4 text-xs font-medium">
            <a
              href="tel:18005553694"
              className="flex items-center gap-1.5 py-1 hover:text-[#D4AF37] transition-colors"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>(800) 555-DOXIE</span>
            </a>
            <span className="text-[#8C7667]">|</span>
            <Link href="/shipping" className="py-1 text-[#C5A059] hover:text-[#E5C158] transition-colors">
              Nationwide In-Cabin Flight Nanny
            </Link>
          </div>
        </div>
      </div>

      {/* Main Top Bar */}
      <header className="sticky top-0 z-40 bg-[#FAF8F5]/95 backdrop-blur-md border-b border-[#E8DFD3] transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4 sm:gap-8">
          {/* Zone 1: Site logo mark + single-line wordmark & tagline */}
          <Link
            href="/"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-2.5 sm:gap-3 text-left group cursor-pointer focus:outline-none min-w-0 shrink-0 min-h-[48px]"
          >
            <Image
              src="/images/site-icon.jpg"
              alt="Royal Crown Dachshunds Logo"
              width={40}
              height={40}
              priority
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg object-cover border border-[#D4AF37]/40 shadow-xs shrink-0"
              referrerPolicy="no-referrer"
            />
            <div className="flex flex-col leading-tight">
              <span className="text-base sm:text-xl font-serif font-bold tracking-tight text-[#2D1B11] group-hover:text-[#8B4513] transition-colors whitespace-nowrap shrink-0 block">
                Royal Crown Dachshunds
              </span>
              <span className="text-[10px] sm:text-[11px] font-medium text-[#8B4513] tracking-wide whitespace-nowrap">
                AKC Dachshund Puppies for Sale · USA
              </span>
            </div>
          </Link>

          {/* Zone 2: Clean single-line nav links */}
          <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#4A3B32]">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`py-2 hover:text-[#2D1B11] hover:underline underline-offset-8 transition-colors whitespace-nowrap shrink-0 ${
                    active ? 'text-[#2D1B11] font-semibold underline' : ''
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action + 48x48 mobile menu button */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <Link
              href="/reserve"
              className="hidden sm:inline-flex items-center justify-center min-h-[48px] px-5 py-2.5 text-xs sm:text-sm font-semibold text-white bg-[#2D1B11] rounded-md hover:bg-[#4A2E1B] transition-colors shadow-sm whitespace-nowrap shrink-0"
            >
              Reserve a Puppy
            </Link>

            {/* Mobile menu toggle (>= 48x48px touch target) */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
              aria-expanded={mobileMenuOpen}
              className="lg:hidden min-w-[48px] min-h-[48px] flex items-center justify-center text-[#2D1B11] hover:text-[#8B4513] focus:outline-none cursor-pointer rounded-md"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Lazy-loaded Mobile menu dropdown */}
        {mobileMenuOpen && (
          <MobileNavDrawer
            pathname={pathname}
            onClose={() => setMobileMenuOpen(false)}
          />
        )}
      </header>
    </>
  );
}
