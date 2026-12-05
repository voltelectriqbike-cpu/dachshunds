'use client';

import Link from 'next/link';
import { TESTIMONIALS } from '@/lib/puppyData';
import { Star, ShieldCheck } from 'lucide-react';

export default function Testimonials() {
  return (
    <section className="py-16 sm:py-24 bg-[#FAF8F5] border-b border-[#E8DFD3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-14">
          <div className="flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-[#8B4513] mb-2">
            <span>Verified Adopter Stories</span>
            <span aria-hidden="true">·</span>
            <span>Over 650 Families Nationwide</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#2D1B11] text-balance">
            Cherished Companions in Homes Across America
          </h2>
          <p className="text-sm sm:text-base text-[#5A493D] mt-3 leading-relaxed">
            Read firsthand accounts from physicians, attorneys, military officers, and devoted dog parents who found their{' '}
            <Link
              href="/puppies"
              className="text-[#2D1B11] font-medium underline underline-offset-4 hover:text-[#8B4513]"
            >
              AKC Dachshund puppies for sale
            </Link>{' '}
            at Royal Crown Dachshunds.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((item) => (
            <div
              key={item.id}
              className="bg-white p-6 sm:p-8 rounded-xl border border-[#E8DFD3] flex flex-col justify-between space-y-4 hover:shadow-md transition-shadow relative"
            >
              <div className="space-y-4">
                {/* Star rating & verified badge */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-[#C5A059]">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <div className="flex items-center gap-1 text-[11px] font-semibold text-[#2D5A27]">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Verified Adopter</span>
                  </div>
                </div>

                {/* Quote Text */}
                <p className="text-xs sm:text-sm text-[#4A3B32] italic leading-relaxed">
                  &ldquo;{item.quote}&rdquo;
                </p>

                {item.veterinarianNote && (
                  <div className="p-2.5 bg-[#FAF8F5] rounded border border-[#E8DFD3] text-[11px] text-[#2D5A27] font-medium">
                    {item.veterinarianNote}
                  </div>
                )}
              </div>

              {/* Adopter info */}
              <div className="pt-4 border-t border-[#F2ECE3] flex items-center justify-between text-xs">
                <div>
                  <div className="font-serif font-bold text-[#2D1B11] text-sm">
                    {item.adopterName}
                  </div>
                  <div className="text-[11px] text-[#7A6A5E]">{item.location}</div>
                </div>
                <div className="text-right">
                  <div className="font-medium text-[#8B4513] text-[11px]">{item.puppyName}</div>
                  <div className="text-[10px] text-[#7A6A5E]">{item.coatDetails}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
