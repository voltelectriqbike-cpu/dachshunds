'use client';

import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageBreadcrumbProps {
  items: BreadcrumbItem[];
}

export default function PageBreadcrumb({ items }: PageBreadcrumbProps) {
  return (
    <div className="bg-[#F5EFE6] border-b border-[#E0D3C1] py-3.5">
      <nav
        aria-label="Breadcrumb"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-2 text-xs text-[#6B5A4E] overflow-x-auto whitespace-nowrap"
      >
        <Link href="/" className="hover:text-[#2D1B11] transition-colors font-medium">
          Home
        </Link>
        {items.map((item, idx) => (
          <span key={idx} className="flex items-center gap-2">
            <ChevronRight className="w-3.5 h-3.5 text-[#A8988B] shrink-0" />
            {item.href ? (
              <Link href={item.href} className="hover:text-[#2D1B11] transition-colors font-medium">
                {item.label}
              </Link>
            ) : (
              <span className="text-[#2D1B11] font-semibold">{item.label}</span>
            )}
          </span>
        ))}
      </nav>
    </div>
  );
}
