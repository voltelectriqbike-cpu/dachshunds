'use client';

import Image from 'next/image';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

interface PuppyLightboxProps {
  images: string[];
  activeIndex: number;
  puppyName: string;
  onClose: () => void;
  onSelectIndex: (index: number) => void;
}

export default function PuppyLightbox({
  images,
  activeIndex,
  puppyName,
  onClose,
  onSelectIndex,
}: PuppyLightboxProps) {
  const handlePrev = () => {
    onSelectIndex((activeIndex - 1 + images.length) % images.length);
  };

  const handleNext = () => {
    onSelectIndex((activeIndex + 1) % images.length);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${puppyName} photo gallery`}
      className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex flex-col items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl aspect-[4/3] rounded-xl overflow-hidden bg-[#1A1009]"
        onClick={(e) => e.stopPropagation()}
      >
        <Image
          src={images[activeIndex] || images[0]}
          alt={`${puppyName} enlarged photo ${activeIndex + 1}`}
          fill
          sizes="100vw"
          quality={90}
          className="object-contain"
          referrerPolicy="no-referrer"
        />

        <button
          type="button"
          onClick={onClose}
          aria-label="Close photo gallery"
          className="absolute top-3 right-3 min-w-[48px] min-h-[48px] rounded-full bg-black/70 hover:bg-black text-white flex items-center justify-center border border-white/20 cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous puppy photo"
              className="absolute left-3 top-1/2 -translate-y-1/2 min-w-[48px] min-h-[48px] rounded-full bg-black/70 hover:bg-black text-white flex items-center justify-center border border-white/20 cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next puppy photo"
              className="absolute right-3 top-1/2 -translate-y-1/2 min-w-[48px] min-h-[48px] rounded-full bg-black/70 hover:bg-black text-white flex items-center justify-center border border-white/20 cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </>
        )}
      </div>
    </div>
  );
}
