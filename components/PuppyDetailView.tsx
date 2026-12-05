'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import Link from 'next/link';
import { Puppy, PUPPIES_DATA } from '@/lib/puppyData';
import PageBreadcrumb from '@/components/PageBreadcrumb';
import { CheckCircle2, FileCheck, Stethoscope, ShieldCheck, ArrowLeft, Plane, Maximize2 } from 'lucide-react';

const PuppyLightbox = dynamic(() => import('@/components/PuppyLightbox'), {
  ssr: false,
});

interface PuppyDetailViewProps {
  puppy: Puppy;
}

export default function PuppyDetailView({ puppy }: PuppyDetailViewProps) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [activeTab, setActiveTab] = useState<'health' | 'lineage' | 'package'>('health');
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const isAvailable = puppy.status === 'Available';
  const displayImages = puppy.galleryImages?.length > 0 ? puppy.galleryImages : [puppy.image];
  const relatedPuppies = PUPPIES_DATA.filter((p) => p.id !== puppy.id).slice(0, 3);

  return (
    <div className="bg-[#FAF8F5]">
      <PageBreadcrumb
        items={[
          { label: 'Available Puppies', href: '/puppies' },
          { label: puppy.name },
        ]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-16">
        {/* Back to catalog link */}
        <div>
          <Link
            href="/puppies"
            className="inline-flex items-center gap-1.5 min-h-[48px] text-xs sm:text-sm font-semibold text-[#8B4513] hover:text-[#2D1B11] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Available Puppies</span>
          </Link>
        </div>

        {/* Contiguous WooCommerce Product Detail Module */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Sticky Gallery Left */}
          <div className="lg:col-span-6 space-y-4 lg:sticky lg:top-28">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-[#F5EFE6] border border-[#E0D3C1] shadow-sm">
              <Image
                src={displayImages[activeImageIndex] || puppy.image}
                alt={`${puppy.name} - ${puppy.coatType} ${puppy.colorPattern} Dachshund`}
                fill
                priority
                fetchPriority="high"
                quality={85}
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-4 left-4 bg-[#FAF8F5]/95 backdrop-blur-sm px-3 py-1.5 rounded text-xs font-semibold text-[#2D1B11] border border-[#E0D3C1]">
                {isAvailable ? 'Available for Adoption' : 'Reserved / Deposit Received'}
              </div>
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                aria-label={`Zoom ${puppy.name} photo`}
                className="absolute bottom-3 right-3 min-w-[48px] min-h-[48px] px-3 rounded-lg bg-black/65 hover:bg-black/80 text-white text-xs font-semibold flex items-center justify-center gap-1.5 backdrop-blur-sm border border-white/20 cursor-pointer transition-colors"
              >
                <Maximize2 className="w-4 h-4" />
                <span className="hidden sm:inline">Zoom</span>
              </button>
            </div>

            {displayImages.length > 1 && (
              <div className="space-y-2">
                <div className="text-xs font-medium text-[#6B5A4E]">
                  Puppy Gallery ({displayImages.length} Backgrounds of {puppy.name})
                </div>
                <div className="flex gap-3 overflow-x-auto pb-1">
                  {displayImages.map((img, idx) => (
                    <button
                      type="button"
                      key={idx}
                      onClick={() => setActiveImageIndex(idx)}
                      aria-label={
                        idx === 0
                          ? `View ${puppy.name} primary portrait`
                          : `View ${puppy.name} alternate background gallery photo`
                      }
                      className={`group/thumb relative w-28 h-20 shrink-0 rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${
                        activeImageIndex === idx
                          ? 'border-[#8B4513] ring-2 ring-[#8B4513]/20'
                          : 'border-[#E8DFD3] opacity-80 hover:opacity-100'
                      }`}
                    >
                      <Image
                        src={img}
                        alt={
                          idx === 0
                            ? `${puppy.name} primary portrait`
                            : `${puppy.name} in alternate background`
                        }
                        fill
                        sizes="112px"
                        className="object-cover"
                        referrerPolicy="no-referrer"
                      />
                      <span className="absolute inset-x-0 bottom-0 bg-black/60 text-white text-[10px] font-medium py-0.5 text-center">
                        {idx === 0 ? 'Portrait' : 'Gallery View'}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sticky Purchase & Details Module Right */}
          <div className="lg:col-span-6 bg-white p-6 sm:p-8 rounded-2xl border border-[#E8DFD3] space-y-6">
            <div>
              <div className="flex items-center gap-2 text-xs text-[#7A6A5E] mb-2">
                <span>{puppy.coatType} Coat</span>
                <span aria-hidden="true">·</span>
                <span>{puppy.colorPattern}</span>
                <span aria-hidden="true">·</span>
                <span>{puppy.gender}</span>
                <span aria-hidden="true">·</span>
                <span>{puppy.size}</span>
              </div>

              <div className="flex items-baseline justify-between gap-4">
                <h1 className="text-3xl sm:text-4xl font-serif font-bold text-[#2D1B11]">
                  {puppy.name}
                </h1>
                <div className="text-2xl sm:text-3xl font-serif font-bold text-[#2D1B11] tabular-nums">
                  ${puppy.price.toLocaleString()}
                </div>
              </div>

              <div className="text-xs font-semibold text-[#8B4513] mt-1">
                {puppy.litterName} · Microchip #{puppy.microchip}
              </div>
            </div>

            <p className="text-sm text-[#4A3B32] leading-relaxed border-t border-[#F2ECE3] pt-4">
              {puppy.personality}
            </p>

            <div className="text-xs text-[#8B4513] font-medium">
              Distinctive Trait: {puppy.specialTrait}
            </div>

            {/* Vital Specs Grid */}
            <div className="grid grid-cols-2 gap-3 text-xs bg-[#FAF8F5] p-4 rounded-xl border border-[#E8DFD3]">
              <div>
                <span className="text-[#7A6A5E] block">Date of Birth</span>
                <span className="font-semibold text-[#2D1B11]">{puppy.birthDate}</span>
              </div>
              <div>
                <span className="text-[#7A6A5E] block">Placement / Ready Date</span>
                <span className="font-semibold text-[#2D1B11]">{puppy.readyDate}</span>
              </div>
              <div>
                <span className="text-[#7A6A5E] block">Estimated Adult Weight</span>
                <span className="font-semibold text-[#2D1B11]">{puppy.estimatedWeight}</span>
              </div>
              <div>
                <span className="text-[#7A6A5E] block">AKC Registration</span>
                <span className="font-semibold text-[#2D5A27]">Official Certified Litter</span>
              </div>
            </div>

            {/* Deposit & Primary CTA */}
            <div className="space-y-3 pt-2 border-t border-[#F2ECE3]">
              <div className="flex items-center justify-between text-xs">
                <span className="text-[#6B5A4E]">Reservation Deposit (Credited 100%):</span>
                <span className="font-bold text-[#2D1B11] tabular-nums">${puppy.depositAmount}</span>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                {isAvailable ? (
                  <Link
                    href={`/reserve?puppy=${puppy.slug}`}
                    className="flex-1 min-h-[48px] py-3.5 px-6 bg-[#2D1B11] hover:bg-[#4A2E1B] text-white text-sm font-semibold rounded-md shadow-sm transition-colors flex items-center justify-center text-center"
                  >
                    Reserve {puppy.name} Now ($500 Deposit)
                  </Link>
                ) : (
                  <span className="flex-1 min-h-[48px] py-3.5 px-6 bg-stone-200 text-stone-500 text-sm font-semibold rounded-md flex items-center justify-center text-center cursor-not-allowed">
                    Currently Reserved
                  </span>
                )}
                <Link
                  href={`/contact?puppy=${encodeURIComponent(puppy.name)}`}
                  className="min-h-[48px] py-3.5 px-5 bg-[#FAF8F5] hover:bg-[#F2ECE3] text-[#2D1B11] border border-[#D8CEBE] text-sm font-semibold rounded-md transition-colors flex items-center justify-center text-center whitespace-nowrap"
                >
                  Inquire About {puppy.name}
                </Link>
              </div>
            </div>

            {/* Quick Assurances */}
            <div className="pt-3 border-t border-[#F2ECE3] space-y-2 text-xs text-[#5A493D]">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#2D5A27] shrink-0" />
                <span>Includes written 10-Year Genetic Health Warranty</span>
              </div>
              <div className="flex items-center gap-2">
                <Plane className="w-4 h-4 text-[#8B4513] shrink-0" />
                <span>
                  Nationwide In-Cabin Flight Nanny delivery available ·{' '}
                  <Link href="/shipping" className="text-[#8B4513] underline">
                    Estimate state rates
                  </Link>
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* WooCommerce-Style Product Tabs */}
        <div className="bg-white rounded-2xl border border-[#E8DFD3] overflow-hidden">
          <div className="flex border-b border-[#E8DFD3] bg-[#F5EFE6] overflow-x-auto">
            <button
              type="button"
              onClick={() => setActiveTab('health')}
              className={`min-h-[48px] px-6 py-3.5 text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer border-b-2 ${
                activeTab === 'health'
                  ? 'border-[#2D1B11] text-[#2D1B11] bg-white'
                  : 'border-transparent text-[#6B5A4E] hover:text-[#2D1B11]'
              }`}
            >
              Genetic &amp; Health Clearances
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('lineage')}
              className={`min-h-[48px] px-6 py-3.5 text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer border-b-2 ${
                activeTab === 'lineage'
                  ? 'border-[#2D1B11] text-[#2D1B11] bg-white'
                  : 'border-transparent text-[#6B5A4E] hover:text-[#2D1B11]'
              }`}
            >
              Pedigree &amp; Lineage
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('package')}
              className={`min-h-[48px] px-6 py-3.5 text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer border-b-2 ${
                activeTab === 'package'
                  ? 'border-[#2D1B11] text-[#2D1B11] bg-white'
                  : 'border-transparent text-[#6B5A4E] hover:text-[#2D1B11]'
              }`}
            >
              Gotcha Day Adoption Package
            </button>
          </div>

          <div className="p-6 sm:p-8">
            {activeTab === 'health' && (
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <Stethoscope className="w-5 h-5 text-[#2D5A27]" />
                  <h2 className="font-serif font-bold text-xl text-[#2D1B11]">
                    Veterinary &amp; Genetic Health Clearances
                  </h2>
                </div>
                <p className="text-xs sm:text-sm text-[#6B5A4E] max-w-3xl">
                  We test all parents through OFA, Embark Veterinary Genetics, and Animal Genetics USA. Every puppy is 100% unaffected by breed-specific hereditary defects.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
                  <div className="p-4 bg-[#FAF8F5] border border-[#E8DFD3] rounded-xl text-xs space-y-1.5">
                    <div className="font-semibold text-[#2D1B11] flex items-center justify-between">
                      <span>PRA-cord1 Eye Test</span>
                      <CheckCircle2 className="w-4 h-4 text-[#2D5A27]" />
                    </div>
                    <div className="text-[#2D5A27] font-medium">{puppy.healthClearances.praCord1}</div>
                    <p className="text-[11px] text-[#7A6A5E]">
                      Zero progressive retinal atrophy genetic markers.
                    </p>
                  </div>

                  <div className="p-4 bg-[#FAF8F5] border border-[#E8DFD3] rounded-xl text-xs space-y-1.5">
                    <div className="font-semibold text-[#2D1B11] flex items-center justify-between">
                      <span>CDDY / CDPA (IVDD Risk)</span>
                      <CheckCircle2 className="w-4 h-4 text-[#2D5A27]" />
                    </div>
                    <div className="text-[#2D5A27] font-medium">{puppy.healthClearances.cddyIvdd}</div>
                    <p className="text-[11px] text-[#7A6A5E]">
                      Spinal health gene profile screened for vertebral calcification.
                    </p>
                  </div>

                  <div className="p-4 bg-[#FAF8F5] border border-[#E8DFD3] rounded-xl text-xs space-y-1.5">
                    <div className="font-semibold text-[#2D1B11] flex items-center justify-between">
                      <span>OFA Patella &amp; Cardiac</span>
                      <CheckCircle2 className="w-4 h-4 text-[#2D5A27]" />
                    </div>
                    <div className="text-[#2D5A27] font-medium">{puppy.healthClearances.patellaOFA}</div>
                    <p className="text-[11px] text-[#7A6A5E]">
                      Examined and certified by board-licensed orthopedic vet.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'lineage' && (
              <div className="space-y-4 max-w-2xl">
                <h2 className="font-serif font-bold text-xl text-[#2D1B11]">
                  Official Sire &amp; Dam Lineage
                </h2>
                <div className="divide-y divide-[#F2ECE3] text-xs sm:text-sm">
                  <div className="py-3 flex justify-between gap-4">
                    <span className="text-[#7A6A5E]">Sire (Father):</span>
                    <span className="font-semibold text-[#2D1B11] text-right">{puppy.sire}</span>
                  </div>
                  <div className="py-3 flex justify-between gap-4">
                    <span className="text-[#7A6A5E]">Dam (Mother):</span>
                    <span className="font-semibold text-[#2D1B11] text-right">{puppy.dam}</span>
                  </div>
                  <div className="py-3 flex justify-between gap-4">
                    <span className="text-[#7A6A5E]">Litter Name:</span>
                    <span className="font-semibold text-[#8B4513] text-right">{puppy.litterName}</span>
                  </div>
                  <div className="py-3 flex justify-between gap-4">
                    <span className="text-[#7A6A5E]">Microchip Registry ID:</span>
                    <span className="font-mono text-[#2D1B11] text-right">{puppy.microchip}</span>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'package' && (
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <FileCheck className="w-5 h-5 text-[#8B4513]" />
                  <h2 className="font-serif font-bold text-xl text-[#2D1B11]">
                    Included With {puppy.name} on Gotcha Day
                  </h2>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-[#4A3B32]">
                  {[
                    'AKC Registration Certificate (Full or Limited)',
                    'Signed 10-Year Genetic Health Warranty',
                    'USDA State Veterinary Travel Health Certificate',
                    'Lifetime Microchip with Pre-Paid AKC Reunite',
                    'Blanket with Mother & Littermates’ Scent',
                    '30-Day Complimentary Pet Insurance Coverage',
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-2.5 p-3 bg-[#FAF8F5] rounded-lg border border-[#E8DFD3]">
                      <CheckCircle2 className="w-4 h-4 text-[#2D5A27] shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Related Puppies (WooCommerce Related Products) */}
        <div className="space-y-6 pt-4">
          <div className="flex items-baseline justify-between border-b border-[#E8DFD3] pb-4">
            <h2 className="text-2xl font-serif font-bold text-[#2D1B11]">
              Other Puppies You May Love
            </h2>
            <Link href="/puppies" className="text-xs font-semibold text-[#8B4513] hover:underline">
              View Full Catalog →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedPuppies.map((rel) => (
              <Link
                key={rel.id}
                href={`/puppies/${rel.slug}`}
                className="group bg-white rounded-xl border border-[#E8DFD3] overflow-hidden flex flex-col hover:shadow-md transition-all"
              >
                <div className="relative aspect-[4/3] bg-[#F5EFE6] overflow-hidden">
                  <Image
                    src={rel.image}
                    alt={rel.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-4 flex items-baseline justify-between">
                  <div>
                    <h3 className="font-serif font-bold text-lg text-[#2D1B11] group-hover:text-[#8B4513]">
                      {rel.name}
                    </h3>
                    <div className="text-xs text-[#6B5A4E]">
                      {rel.coatType} · {rel.colorPattern}
                    </div>
                  </div>
                  <span className="font-serif font-bold text-[#2D1B11] tabular-nums">
                    ${rel.price.toLocaleString()}
                  </span>
                </div>
              </Link>
            ))}
          </div>

          {/* Cross-Silo Resource & Internal Linking Engine */}
          <div className="bg-[#F5EFE6] border border-[#E0D3C1] rounded-2xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-1.5 max-w-2xl">
              <div className="text-xs font-semibold tracking-wider text-[#8B4513]">
                Breeder Resources &amp; Lineage Hubs
              </div>
              <h2 className="text-xl font-serif font-bold text-[#2D1B11]">
                Explore {puppy.coatType} Lineage &amp; 50-State Care Guides
              </h2>
              <p className="text-xs sm:text-sm text-[#5A493D]">
                Compare {puppy.colorPattern} breed traits, verify IVDD spinal care harnesses and ramps, or calculate delivery rates to your home state.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href={
                  puppy.colorPattern.includes('Dapple')
                    ? '/coats/dapple-dachshund'
                    : puppy.colorPattern === 'English Cream'
                    ? '/coats/english-cream-dachshund'
                    : puppy.coatType === 'Wirehaired'
                    ? '/coats/wirehaired-dachshund'
                    : '/coats/smooth-coat-dachshund'
                }
                className="min-h-[48px] px-4 py-2.5 bg-white hover:bg-[#FAF8F5] border border-[#D8CEBE] rounded-md text-xs font-semibold text-[#2D1B11] inline-flex items-center transition-colors"
              >
                {puppy.coatType} Coat Silo →
              </Link>
              <Link
                href="/puppies/near-me"
                className="min-h-[48px] px-4 py-2.5 bg-white hover:bg-[#FAF8F5] border border-[#D8CEBE] rounded-md text-xs font-semibold text-[#2D1B11] inline-flex items-center transition-colors"
              >
                Puppies Near Me (50 States) →
              </Link>
              <Link
                href="/guides/dachshund-ivdd-health-care-accessories"
                className="min-h-[48px] px-4 py-2.5 bg-[#2D1B11] hover:bg-[#4A2E1B] rounded-md text-xs font-semibold text-white inline-flex items-center transition-colors"
              >
                IVDD &amp; Spinal Care Guide
              </Link>
            </div>
          </div>
        </div>
      </div>

      {lightboxOpen && (
        <PuppyLightbox
          images={displayImages}
          activeIndex={activeImageIndex}
          puppyName={puppy.name}
          onClose={() => setLightboxOpen(false)}
          onSelectIndex={(idx) => setActiveImageIndex(idx)}
        />
      )}
    </div>
  );
}
