'use client';

import Link from 'next/link';
import { ShieldCheck } from 'lucide-react';

interface MobileNavDrawerProps {
  pathname: string;
  onClose: () => void;
}

export default function MobileNavDrawer({ pathname, onClose }: MobileNavDrawerProps) {
  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const links = [
    { href: '/', label: 'Home' },
    { href: '/puppies', label: 'Available Puppies' },
    { href: '/coats', label: 'Coat & Color Varieties' },
    { href: '/puppies/near-me', label: 'Puppies Near Me (50 States)' },
    { href: '/adoption', label: 'Adoption Process & Checklist' },
    { href: '/about', label: 'About Our Texas & Ohio Estates' },
    { href: '/shipping', label: 'Safe Flight Nanny & Delivery' },
    { href: '/guides', label: 'Care, IVDD & Breed Guides' },
    { href: '/contact', label: 'Contact & Estate Visiting Policy' },
  ];

  return (
    <div className="lg:hidden border-t border-[#E8DFD3] bg-[#FAF8F5] px-4 sm:px-6 py-5 space-y-4 shadow-lg">
      <div className="flex flex-col text-base font-medium text-[#4A3B32]">
        {links.map((link, idx) => (
          <Link
            key={link.href}
            href={link.href}
            onClick={onClose}
            className={`min-h-[48px] flex items-center text-left py-2 hover:text-[#2D1B11] transition-colors ${
              idx < links.length - 1 ? 'border-b border-[#F0E6D8]' : ''
            } ${isActive(link.href) ? 'text-[#2D1B11] font-semibold' : ''}`}
          >
            {link.label}
          </Link>
        ))}
      </div>
      <div className="pt-1">
        <Link
          href="/reserve"
          onClick={onClose}
          className="min-h-[48px] flex items-center justify-center w-full py-3 text-center text-sm font-semibold text-white bg-[#2D1B11] rounded-md hover:bg-[#4A2E1B] transition-colors shadow-sm"
        >
          Reserve Puppy or Join Waitlist
        </Link>
      </div>
      <div className="pt-1 text-xs text-[#7A6A5E] text-center flex items-center justify-center gap-2">
        <ShieldCheck className="w-4 h-4 text-[#2D5A27]" />
        <span>USDA Licensed &amp; AKC Bred with H.E.A.R.T.</span>
      </div>
    </div>
  );
}
