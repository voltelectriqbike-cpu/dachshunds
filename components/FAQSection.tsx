'use client';

import { useState } from 'react';
import Link from 'next/link';
import { FAQ_ITEMS, type FAQCategory } from '@/lib/puppyData';
import { ChevronDown, HelpCircle, ArrowRight } from 'lucide-react';

const CATEGORIES: ('All' | FAQCategory)[] = [
  'All',
  'Health & IVDD',
  'Adoption & Pricing',
  'Shipping & Care',
];

export default function FAQSection() {
  const [activeCategory, setActiveCategory] = useState<'All' | FAQCategory>('All');
  const [openIds, setOpenIds] = useState<string[]>([
    'faq-ivdd-health-testing',
    'faq-akc-home-raised',
    'faq-nationwide-flight-nanny',
  ]);

  const toggleItem = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const filteredItems =
    activeCategory === 'All'
      ? FAQ_ITEMS
      : FAQ_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="py-16 sm:py-24 bg-white border-b border-[#E8DFD3]"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-10">
          <div className="flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-[#8B4513] mb-2">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Dachshund Breeder Guide &amp; Answers</span>
          </div>
          <h2
            id="faq-heading"
            className="text-3xl sm:text-4xl font-serif font-bold text-[#2D1B11] text-balance"
          >
            Dachshund Puppies for Sale: Frequently Asked Questions
          </h2>
          <p className="text-sm sm:text-base text-[#5A493D] mt-3 leading-relaxed">
            Clear answers on our AKC{' '}
            <Link
              href="/puppies"
              className="text-[#2D1B11] font-medium underline underline-offset-4 hover:text-[#8B4513]"
            >
              Dachshund puppies for sale
            </Link>
            ,{' '}
            <a
              href="https://www.akc.org/dog-breeds/dachshund/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#8B4513] font-medium underline underline-offset-4 hover:text-[#2D1B11]"
            >
              AKC breed standards
            </a>
            , IVDD spinal screening, adoption pricing, and safe 50-state flight nanny delivery from our Texas estate.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`min-h-[48px] sm:min-h-[40px] px-4 py-2 rounded-md text-xs font-semibold transition-colors cursor-pointer border ${
                  isActive
                    ? 'bg-[#2D1B11] text-white border-[#2D1B11]'
                    : 'bg-[#FAF8F5] text-[#4A3B32] border-[#E8DFD3] hover:border-[#8B4513]'
                }`}
              >
                {category === 'All' ? 'All Questions' : category}
              </button>
            );
          })}
        </div>

        {/* Accordion List (keeps full answer copy in DOM for search crawlers) */}
        <div className="space-y-3">
          {filteredItems.map((item) => {
            const isOpen = openIds.includes(item.id);
            return (
              <div
                key={item.id}
                className={`rounded-xl border transition-colors ${
                  isOpen
                    ? 'bg-[#FAF8F5] border-[#C5A059]/70'
                    : 'bg-[#FAF8F5]/60 border-[#E8DFD3] hover:border-[#C5A059]/60'
                }`}
              >
                <h3 className="m-0">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`${item.id}-panel`}
                    onClick={() => toggleItem(item.id)}
                    className="w-full px-5 sm:px-6 py-4 sm:py-5 text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <div className="space-y-1">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[#8B4513] block">
                        {item.category}
                      </span>
                      <span className="font-serif font-bold text-base sm:text-lg text-[#2D1B11] block">
                        {item.question}
                      </span>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 text-[#8B4513] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                </h3>

                <div
                  id={`${item.id}-panel`}
                  className={`grid transition-all duration-200 ease-in-out ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 sm:px-6 pb-5 pt-1 text-xs sm:text-sm text-[#4A3B32] leading-relaxed border-t border-[#E8DFD3]/70">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Helpful Internal Links Strip for Crawlers & Visitors */}
        <div className="mt-10 p-6 bg-[#FAF8F5] rounded-xl border border-[#E8DFD3] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h3 className="font-serif font-bold text-base text-[#2D1B11]">
              Still comparing coats, pedigrees, or state delivery options?
            </h3>
            <p className="text-xs text-[#5A493D]">
              Browse our current health-tested litters or calculate exact flight nanny rates to your home state.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/shipping"
              className="min-h-[48px] inline-flex items-center justify-center px-4 py-2.5 bg-white border border-[#D8CEBE] hover:bg-[#F2ECE3] text-[#2D1B11] text-xs font-semibold rounded-md transition-colors"
            >
              50-State Delivery Estimator
            </Link>
            <Link
              href="/faq"
              className="min-h-[48px] inline-flex items-center justify-center px-4 py-2.5 bg-white border border-[#D8CEBE] hover:bg-[#F2ECE3] text-[#2D1B11] text-xs font-semibold rounded-md transition-colors"
            >
              Full Breeder FAQ
            </Link>
            <Link
              href="/puppies"
              className="min-h-[48px] px-4 py-2.5 bg-[#2D1B11] hover:bg-[#4A2E1B] text-white text-xs font-semibold rounded-md inline-flex items-center justify-center gap-1.5 transition-colors"
            >
              <span>Browse Dachshund Puppies for Sale</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
