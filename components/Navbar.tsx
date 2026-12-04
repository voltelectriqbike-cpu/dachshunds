'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Image from 'next/image';
import { Menu, X, ShieldCheck, Phone } from 'lucide-react';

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
      <div className="bg-[#2D1B11] text-[#EFE6DC] text-xs py-2 px-4 border-b border-[#3D281B] tracking-wide">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-1 text-center sm:text-left">
          <div className="flex items-center gap-2 justify-center">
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
            <Link href="/shipping" className="text-[#C5A059] hover:text-[#E5C158] transition-colors">
              Nationwide In-Cabin Flight Nanny
            </Link>
          </div>
        </div>
      </div>

      {/* Main Top Bar */}
      <header className="sticky top-0 z-40 bg-[#FAF8F5]/95 backdrop-blur-md border-b border-[#E8DFD3] transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-8">
          {/* Zone 1: Site logo mark + single-line wordmark */}
          <Link
            href="/"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-3 text-left group cursor-pointer focus:outline-none whitespace-nowrap shrink-0"
          >
            <Image
              src="/images/site-icon.jpg"
              alt="Royal Crown Dachshunds Logo"
              width={40}
              height={40}
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg object-cover border border-[#D4AF37]/40 shadow-xs shrink-0"
              referrerPolicy="no-referrer"
            />
            <span className="text-lg sm:text-xl font-serif font-bold tracking-tight text-[#2D1B11] group-hover:text-[#8B4513] transition-colors whitespace-nowrap shrink-0 block">
              Royal Crown Dachshunds
            </span>
          </Link>

          {/* Zone 2: Clean single-line nav links */}
          <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#4A3B32]">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`hover:text-[#2D1B11] hover:underline underline-offset-8 transition-colors whitespace-nowrap shrink-0 ${
                    active ? 'text-[#2D1B11] font-semibold underline' : ''
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center gap-3 shrink-0">
            <Link
              href="/reserve"
              className="px-5 py-2.5 text-xs sm:text-sm font-semibold text-white bg-[#2D1B11] rounded-md hover:bg-[#4A2E1B] transition-colors shadow-sm whitespace-nowrap shrink-0"
            >
              Reserve a Puppy
            </Link>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
              className="lg:hidden p-2 text-[#2D1B11] hover:text-[#8B4513] focus:outline-none cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile menu dropdown */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-[#E8DFD3] bg-[#FAF8F5] px-6 py-6 space-y-4 shadow-lg animate-in slide-in-from-top duration-200">
            <div className="flex flex-col space-y-3 text-base font-medium text-[#4A3B32]">
              <Link
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                className={`text-left py-2 hover:text-[#2D1B11] transition-colors border-b border-[#F0E6D8] ${
                  pathname === '/' ? 'text-[#2D1B11] font-semibold' : ''
                }`}
              >
                Home
              </Link>
              <Link
                href="/puppies"
                onClick={() => setMobileMenuOpen(false)}
                className={`text-left py-2 hover:text-[#2D1B11] transition-colors border-b border-[#F0E6D8] ${
                  isActive('/puppies') ? 'text-[#2D1B11] font-semibold' : ''
                }`}
              >
                Available Puppies
              </Link>
              <Link
                href="/adoption"
                onClick={() => setMobileMenuOpen(false)}
                className={`text-left py-2 hover:text-[#2D1B11] transition-colors border-b border-[#F0E6D8] ${
                  isActive('/adoption') ? 'text-[#2D1B11] font-semibold' : ''
                }`}
              >
                Adoption Process &amp; Checklist
              </Link>
              <Link
                href="/about"
                onClick={() => setMobileMenuOpen(false)}
                className={`text-left py-2 hover:text-[#2D1B11] transition-colors border-b border-[#F0E6D8] ${
                  isActive('/about') ? 'text-[#2D1B11] font-semibold' : ''
                }`}
              >
                About Our Texas &amp; Ohio Estates
              </Link>
              <Link
                href="/shipping"
                onClick={() => setMobileMenuOpen(false)}
                className={`text-left py-2 hover:text-[#2D1B11] transition-colors border-b border-[#F0E6D8] ${
                  isActive('/shipping') ? 'text-[#2D1B11] font-semibold' : ''
                }`}
              >
                Safe Flight Nanny &amp; Delivery
              </Link>
              <Link
                href="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className={`text-left py-2 hover:text-[#2D1B11] transition-colors ${
                  isActive('/contact') ? 'text-[#2D1B11] font-semibold' : ''
                }`}
              >
                Contact &amp; Estate Visiting Policy
              </Link>
            </div>
            <div className="pt-2">
              <Link
                href="/reserve"
                onClick={() => setMobileMenuOpen(false)}
                className="block w-full py-3 text-center text-sm font-semibold text-white bg-[#2D1B11] rounded-md hover:bg-[#4A2E1B] transition-colors shadow-sm"
              >
                Reserve Puppy or Join Waitlist
              </Link>
            </div>
            <div className="pt-2 text-xs text-[#7A6A5E] text-center flex items-center justify-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#2D5A27]" />
              <span>USDA Licensed &amp; AKC Bred with H.E.A.R.T.</span>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
