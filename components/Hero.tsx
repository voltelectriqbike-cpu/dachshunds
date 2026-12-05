'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Pause,
  Play,
  Sparkles,
} from 'lucide-react';

interface SlideData {
  id: number;
  image: string;
  puppyName: string;
  puppySlug: string;
  litter: string;
  kicker: string;
  title: string;
  description: string;
  highlightBadge: string;
  trustPoints: string[];
}

const SLIDES: SlideData[] = [
  {
    id: 1,
    image: '/images/hero.jpg',
    puppyName: 'Oliver',
    puppySlug: 'oliver-mini-shaded-red',
    litter: 'Autumn Splendor Litter',
    kicker: 'AKC Dachshund Puppies for Sale · Texas & Ohio Estates',
    title: 'AKC Dachshund Puppies for Sale, Bred with Heritage & Heart.',
    description:
      'Discover health-tested miniature and standard Dachshund puppies for sale across all 50 US states. Raised inside our home for sound spinal structure, calm lap temperament, and backed by a 10-year genetic health warranty.',
    highlightBadge: 'Miniature Shaded Red · 10-Week Wellness Certificate',
    trustPoints: [
      'USDA Class A Licensed #74-A-1892',
      '10-Year Genetic Health Warranty',
      '100% In-Cabin Flight Nanny Delivery',
    ],
  },
  {
    id: 2,
    image: '/images/longhair.jpg',
    puppyName: 'Seraphina',
    puppySlug: 'seraphina-mini-english-cream',
    litter: 'Royal Silk UK Lineage',
    kicker: 'Rare British Pedigree Dachshund Puppies for Sale',
    title: 'English Cream Longhaired Dachshund Puppies for Sale.',
    description:
      'Prized for angelic, flowing coats and sweet, gentle temperaments. Our English Cream Dachshund puppies for sale come from parents certified clear of PRA-cord1 and spinal CDDY/IVDD risk mutations.',
    highlightBadge: 'Pure English Cream · UK Bloodlines · Ready Soon',
    trustPoints: [
      'AKC Bred with H.E.A.R.T. Certified',
      'OFA Patellas & CAER Eyes Certified',
      'Zero Cargo Hold Policy Nationwide',
    ],
  },
  {
    id: 3,
    image: '/images/dapple.jpg',
    puppyName: 'Jasper',
    puppySlug: 'jasper-mini-silver-dapple',
    litter: 'Constellation Heritage Litter',
    kicker: 'Dapple Dachshund Puppies for Sale · Zero Genetic Compromise',
    title: 'Silver Dapple Dachshund Puppies for Sale Nationwide.',
    description:
      'Raised through the Puppy Culture protocol with early neurological stimulation (ENS). Explore our Silver Dapple Dachshund puppies for sale with striking marbled coats and affectionate personalities.',
    highlightBadge: 'Silver Dapple Swirl · Hazel Eyes · Pre-Microchipped',
    trustPoints: [
      '100% Genetic Health Screened',
      'Puppy Culture & Bio-Sensor ENS Socialized',
      'Door-to-Airport White-Glove Handover',
    ],
  },
];

const SLIDE_DURATION = 6500;

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const progressIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const goToNextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
    setProgress(0);
  }, []);

  const goToPrevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
    setProgress(0);
  }, []);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
    setProgress(0);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') goToNextSlide();
      if (e.key === 'ArrowLeft') goToPrevSlide();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [goToNextSlide, goToPrevSlide]);

  useEffect(() => {
    if (isPaused) {
      if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);
      return;
    }

    const intervalStep = 50;
    progressIntervalRef.current = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          goToNextSlide();
          return 0;
        }
        return prev + (intervalStep / SLIDE_DURATION) * 100;
      });
    }, intervalStep);

    return () => {
      if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);
    };
  }, [isPaused, goToNextSlide]);

  const activeSlide = SLIDES[currentSlide];

  return (
    <section
      aria-label="Hero Showcase Slider"
      className="relative w-full min-h-[580px] sm:h-[calc(100vh-80px)] sm:max-h-[820px] bg-[#1A1009] overflow-hidden select-none border-b border-[#3D281B]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Full-Cover Slide Background Images (Slide 1 renders immediately for instant LCP) */}
      <div className="absolute inset-0 z-0">
        {SLIDES.map((slide, idx) => {
          const isActive = idx === currentSlide;
          return (
            <div
              key={slide.id}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-opacity duration-700 ease-out ${
                isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
              }`}
            >
              <Image
                src={slide.image}
                alt={slide.title}
                fill
                priority={idx === 0}
                fetchPriority={idx === 0 ? 'high' : 'auto'}
                quality={82}
                sizes="100vw"
                className="object-cover object-center lg:object-[center_35%]"
                referrerPolicy="no-referrer"
              />
            </div>
          );
        })}

        <div className="absolute inset-0 z-20 bg-gradient-to-r from-black/90 via-black/65 to-black/30 lg:from-black/85 lg:via-black/55 lg:to-transparent" />
        <div className="absolute inset-0 z-20 bg-gradient-to-t from-black/85 via-transparent to-black/35" />
      </div>

      {/* Slide Content Layer */}
      <div className="relative z-30 h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-between py-6 sm:py-8 lg:py-10">
        {/* Top Slide Meta Bar */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs font-medium tracking-wide text-[#E5C158] bg-black/45 backdrop-blur-md px-3.5 py-2 rounded-md border border-white/10">
            <span>{activeSlide.kicker}</span>
          </div>

          <div className="flex items-center gap-1 bg-black/45 backdrop-blur-md pl-3 pr-1 py-0.5 rounded-md border border-white/10 text-white/90 text-xs shrink-0">
            <span className="font-mono tabular-nums text-[#E5C158]">
              0{currentSlide + 1}
            </span>
            <span className="text-white/40">/</span>
            <span className="font-mono tabular-nums text-white/60">
              0{SLIDES.length}
            </span>
            <button
              type="button"
              onClick={() => setIsPaused(!isPaused)}
              aria-label={isPaused ? 'Play slide rotation' : 'Pause slide rotation'}
              className="min-w-[48px] min-h-[48px] flex items-center justify-center hover:text-[#E5C158] transition-colors cursor-pointer"
            >
              {isPaused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Center Editorial Headlines & CTAs */}
        <div className="max-w-2xl lg:max-w-3xl my-auto py-4 space-y-4 sm:space-y-5">
          <div className="space-y-4">
            {/* Highlight Link */}
            <Link
              href={`/puppies/${activeSlide.puppySlug}`}
              className="inline-flex items-center gap-1.5 min-h-[48px] sm:min-h-[36px] text-xs text-[#EFE6DC] bg-white/10 hover:bg-white/20 backdrop-blur-md px-3.5 py-2 sm:py-1.5 rounded-md border border-white/15 transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#E5C158] shrink-0" />
              <span>Featured: {activeSlide.highlightBadge} →</span>
            </Link>

            {/* Main Headline */}
            <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-[3.25rem] font-serif font-bold text-white leading-[1.12] text-balance drop-shadow-md">
              {activeSlide.title}
            </h1>

            {/* Description */}
            <p className="text-sm sm:text-base lg:text-lg text-[#E0D3C1] leading-relaxed max-w-2xl font-normal drop-shadow-xs">
              {activeSlide.description}
            </p>

            {/* Trust Points */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-white/90 pt-1">
              {activeSlide.trustPoints.map((point, idx) => (
                <div key={idx} className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#4E9F3D] shrink-0" />
                  <span>{point}</span>
                </div>
              ))}
            </div>

            {/* CTAs with >=48px mobile touch target height */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
              <Link
                href="/puppies"
                className="min-h-[48px] px-6 py-3 bg-[#E5C158] hover:bg-[#D4AF37] text-[#21130B] text-xs sm:text-sm font-bold rounded-md shadow-lg transition-all flex items-center justify-center text-center whitespace-nowrap"
              >
                Browse Dachshund Puppies for Sale
              </Link>
              <Link
                href="/reserve"
                className="min-h-[48px] px-6 py-3 bg-black/50 hover:bg-black/70 text-white text-xs sm:text-sm font-semibold rounded-md border border-white/25 backdrop-blur-sm transition-colors flex items-center justify-center text-center whitespace-nowrap"
              >
                Reserve Puppy or Join Waitlist
              </Link>
              <Link
                href="/adoption"
                className="min-h-[48px] px-4 py-3 text-xs sm:text-sm text-[#EFE6DC] hover:text-white underline underline-offset-4 transition-colors flex items-center justify-center text-center whitespace-nowrap"
              >
                How Adoption Works →
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Slider Control Dock */}
        <div className="pt-4 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2 sm:gap-3 flex-1 max-w-md">
            {SLIDES.map((slide, idx) => {
              const isActive = currentSlide === idx;
              return (
                <button
                  type="button"
                  key={slide.id}
                  onClick={() => goToSlide(idx)}
                  className="flex-1 min-h-[48px] flex flex-col justify-center group text-left cursor-pointer focus:outline-none"
                  aria-label={`Go to slide ${idx + 1}: ${slide.puppyName}`}
                >
                  <div className="h-1.5 w-full bg-white/20 rounded-full overflow-hidden">
                    {isActive ? (
                      <div
                        className="h-full bg-[#E5C158] transition-all duration-75 ease-linear rounded-full"
                        style={{ width: `${progress}%` }}
                      />
                    ) : (
                      <div className="h-full bg-transparent group-hover:bg-white/40 transition-colors" />
                    )}
                  </div>
                  <div className="mt-1.5 flex items-center justify-between text-[11px]">
                    <span
                      className={`font-semibold transition-colors ${
                        isActive ? 'text-[#E5C158]' : 'text-white/60 group-hover:text-white'
                      }`}
                    >
                      {slide.puppyName}
                    </span>
                    <span className="hidden sm:inline text-white/40 text-[10px] tabular-nums">
                      0{idx + 1}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2 self-end sm:self-auto">
            <button
              type="button"
              onClick={goToPrevSlide}
              aria-label="Previous slide"
              className="min-w-[48px] min-h-[48px] flex items-center justify-center rounded-full bg-black/40 hover:bg-black/70 text-white border border-white/20 backdrop-blur-md transition-all hover:scale-105 active:scale-95 cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={goToNextSlide}
              aria-label="Next slide"
              className="min-w-[48px] min-h-[48px] flex items-center justify-center rounded-full bg-black/40 hover:bg-black/70 text-white border border-white/20 backdrop-blur-md transition-all hover:scale-105 active:scale-95 cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
