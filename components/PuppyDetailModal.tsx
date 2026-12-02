'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { Puppy } from '@/lib/puppyData';
import { X, ShieldCheck, Award, Heart, CheckCircle2, FileCheck, Stethoscope, Sparkles } from 'lucide-react';

interface PuppyDetailModalProps {
  puppy: Puppy | null;
  onClose: () => void;
  onReserve: (puppy: Puppy) => void;
}

export default function PuppyDetailModal({
  puppy,
  onClose,
  onReserve,
}: PuppyDetailModalProps) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!puppy) return null;

  const isAvailable = puppy.status === 'Available';
  const displayImages = puppy.galleryImages?.length > 0 ? puppy.galleryImages : [puppy.image];

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 md:p-6 animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative bg-[#FAF8F5] w-full max-w-4xl rounded-2xl shadow-2xl border border-[#E0D3C1] overflow-hidden my-auto max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#E8DFD3] flex items-center justify-between bg-[#F5EFE6]">
          <div className="flex items-center gap-3">
            <span className="text-xs uppercase tracking-wider font-semibold text-[#8B4513]">
              Official Puppy Health & Lineage Dossier
            </span>
            <span className="text-[#8C7667]">·</span>
            <span className="text-xs font-mono text-[#5A493D]">
              Microchip #{puppy.microchip}
            </span>
          </div>
          <button
            onClick={onClose}
            aria-label="Close dialog"
            className="p-1.5 text-[#5A493D] hover:text-[#2D1B11] hover:bg-[#E8DFD3] rounded-full transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="overflow-y-auto p-6 space-y-8 flex-1">
          {/* Main Showcase Split */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            {/* Gallery Column */}
            <div className="md:col-span-6 space-y-3">
              <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-[#F5EFE6] border border-[#E0D3C1]">
                <Image
                  src={displayImages[activeImageIndex] || puppy.image}
                  alt={`${puppy.name} photo`}
                  fill
                  sizes="(max-width: 768px) 100vw, 450px"
                  className="object-cover object-center"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Thumbnails if multiple */}
              {displayImages.length > 1 && (
                <div className="flex gap-2.5">
                  {displayImages.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveImageIndex(idx)}
                      className={`relative w-20 h-16 rounded-md overflow-hidden border-2 transition-all cursor-pointer ${
                        activeImageIndex === idx
                          ? 'border-[#8B4513] ring-2 ring-[#8B4513]/20'
                          : 'border-[#E8DFD3] opacity-70 hover:opacity-100'
                      }`}
                    >
                      <Image
                        src={img}
                        alt="Thumbnail"
                        fill
                        className="object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Overview Column */}
            <div className="md:col-span-6 space-y-4">
              <div>
                <div className="text-xs font-medium text-[#7A6A5E] mb-1">
                  {puppy.coatType} Coat · {puppy.colorPattern} · {puppy.gender}
                </div>
                <div className="flex items-baseline justify-between">
                  <h2 className="text-3xl font-serif font-bold text-[#2D1B11]">
                    {puppy.name}
                  </h2>
                  <div className="text-2xl font-serif font-bold text-[#2D1B11] tabular-nums">
                    ${puppy.price.toLocaleString()}
                  </div>
                </div>
                <div className="text-xs text-[#8B4513] font-medium mt-1">
                  Litter: {puppy.litterName}
                </div>
              </div>

              {/* Trait & Personality Box */}
              <div className="p-4 bg-white rounded-lg border border-[#E8DFD3] space-y-2 text-xs leading-relaxed text-[#4A3B32]">
                <div className="font-semibold text-[#2D1B11]">Personality & Temperament:</div>
                <p>{puppy.personality}</p>
                <div className="text-[#8B4513] font-medium pt-1">
                  Distinctive Marker: {puppy.specialTrait}
                </div>
              </div>

              {/* Vital Stats Table */}
              <div className="grid grid-cols-2 gap-3 text-xs bg-[#FAF8F5] p-3 rounded-lg border border-[#E8DFD3]">
                <div>
                  <span className="text-[#7A6A5E] block">Date of Birth:</span>
                  <span className="font-semibold text-[#2D1B11]">{puppy.birthDate}</span>
                </div>
                <div>
                  <span className="text-[#7A6A5E] block">Placement / Ready Date:</span>
                  <span className="font-semibold text-[#2D1B11]">{puppy.readyDate}</span>
                </div>
                <div>
                  <span className="text-[#7A6A5E] block">Estimated Adult Weight:</span>
                  <span className="font-semibold text-[#2D1B11]">{puppy.estimatedWeight}</span>
                </div>
                <div>
                  <span className="text-[#7A6A5E] block">AKC Registration:</span>
                  <span className="font-semibold text-[#2D5A27]">Official Certified Litter</span>
                </div>
              </div>

              {/* Sire & Dam Pedigree */}
              <div className="text-xs border-t border-[#E8DFD3] pt-3 space-y-1.5 text-[#5A493D]">
                <div className="flex items-start justify-between">
                  <span className="text-[#7A6A5E]">Sire (Father):</span>
                  <span className="font-medium text-right text-[#2D1B11] max-w-[240px]">
                    {puppy.sire}
                  </span>
                </div>
                <div className="flex items-start justify-between">
                  <span className="text-[#7A6A5E]">Dam (Mother):</span>
                  <span className="font-medium text-right text-[#2D1B11] max-w-[240px]">
                    {puppy.dam}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Genetic & Health Clearance Table */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center gap-2">
              <Stethoscope className="w-5 h-5 text-[#2D5A27]" />
              <h3 className="font-serif font-bold text-lg text-[#2D1B11]">
                Veterinary & Genetic Health Clearances
              </h3>
            </div>
            <p className="text-xs text-[#6B5A4E]">
              We test all parents through OFA, Embark Veterinary Genetics, and Animal Genetics USA. Every puppy is 100% unaffected by breed-specific hereditary defects.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              <div className="p-3 bg-white border border-[#E8DFD3] rounded-lg text-xs space-y-1">
                <div className="font-semibold text-[#2D1B11] flex items-center justify-between">
                  <span>PRA-cord1 Eye Test</span>
                  <CheckCircle2 className="w-4 h-4 text-[#2D5A27]" />
                </div>
                <div className="text-[#2D5A27] font-medium">{puppy.healthClearances.praCord1}</div>
                <p className="text-[11px] text-[#7A6A5E]">
                  Zero progressive retinal atrophy genetic markers.
                </p>
              </div>

              <div className="p-3 bg-white border border-[#E8DFD3] rounded-lg text-xs space-y-1">
                <div className="font-semibold text-[#2D1B11] flex items-center justify-between">
                  <span>CDDY / CDPA (IVDD Risk)</span>
                  <CheckCircle2 className="w-4 h-4 text-[#2D5A27]" />
                </div>
                <div className="text-[#2D5A27] font-medium">{puppy.healthClearances.cddyIvdd}</div>
                <p className="text-[11px] text-[#7A6A5E]">
                  Spinal health gene profile screened for vertebral calcification.
                </p>
              </div>

              <div className="p-3 bg-white border border-[#E8DFD3] rounded-lg text-xs space-y-1">
                <div className="font-semibold text-[#2D1B11] flex items-center justify-between">
                  <span>OFA Patella & Cardiac</span>
                  <CheckCircle2 className="w-4 h-4 text-[#2D5A27]" />
                </div>
                <div className="text-[#2D5A27] font-medium">{puppy.healthClearances.patellaOFA}</div>
                <p className="text-[11px] text-[#7A6A5E]">
                  Examined and certified by board-licensed orthopedic vet.
                </p>
              </div>
            </div>
          </div>

          {/* What Is Included Checklist */}
          <div className="p-4 bg-[#F5EFE6] rounded-xl border border-[#E0D3C1] space-y-3">
            <h4 className="font-serif font-bold text-sm text-[#2D1B11] flex items-center gap-2">
              <FileCheck className="w-4 h-4 text-[#8B4513]" />
              <span>What Comes With Your Puppy on Gotcha Day:</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#4A3B32]">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#2D5A27] shrink-0" />
                <span>AKC Registration Certificate (Full or Limited)</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#2D5A27] shrink-0" />
                <span>Signed 10-Year Genetic Health Warranty</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#2D5A27] shrink-0" />
                <span>USDA State Veterinary Travel Health Certificate</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#2D5A27] shrink-0" />
                <span>Lifetime Microchip with Pre-Paid AKC Reunite</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#2D5A27] shrink-0" />
                <span>Blanket with Mother & Littermates&apos; Scent</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#2D5A27] shrink-0" />
                <span>30-Day Complimentary Pet Insurance Coverage</span>
              </div>
            </div>
          </div>
        </div>

        {/* Modal Footer with Direct Reservation Action */}
        <div className="p-4 sm:p-6 bg-white border-t border-[#E8DFD3] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-xs text-[#5A493D] text-center sm:text-left">
            <span className="font-semibold text-[#2D1B11]">
              Deposit Amount: ${puppy.depositAmount}
            </span>
            <span className="block text-[#7A6A5E]">
              Applied 100% towards balance · Safe and refundable deposit terms
            </span>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              onClick={onClose}
              className="flex-1 sm:flex-none px-4 py-2.5 text-xs font-semibold text-[#5A493D] hover:text-[#2D1B11] border border-[#D8CEBE] rounded-md transition-colors cursor-pointer"
            >
              Close Dossier
            </button>
            <button
              onClick={() => {
                onReserve(puppy);
                onClose();
              }}
              disabled={!isAvailable}
              className={`flex-1 sm:flex-none px-6 py-2.5 text-xs sm:text-sm font-semibold rounded-md shadow-sm transition-colors cursor-pointer whitespace-nowrap ${
                isAvailable
                  ? 'bg-[#2D1B11] hover:bg-[#4A2E1B] text-white'
                  : 'bg-stone-200 text-stone-500 cursor-not-allowed'
              }`}
            >
              {isAvailable ? `Reserve ${puppy.name} Now` : 'Puppy Reserved'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
