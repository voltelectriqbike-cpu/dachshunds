'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Award,
  Plane,
  HeartHandshake,
  CheckCircle2,
  Pause,
  Play,
  Sparkles,
} from 'lucide-react';

interface HeroProps {
  onBrowsePuppies: () => void;
  onAdoptionProcess: () => void;
  onOpenReservation: () => void;
}

interface SlideData {
  id: number;
  image: string;
  puppyName: string;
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
    litter: 'Autumn Splendor Litter',
    kicker: 'Premier American Dachshund Estate · Texas & Ohio',
    title: 'Exceptional Dachshunds, Bred with Heritage & Heart.',
    description:
      'Ethically raised miniature and standard Dachshunds bred for sound spinal structure, calm lap temperament, and long, joyful lives. Backed by our 10-year genetic health warranty.',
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
    litter: 'Royal Silk UK Lineage',
    kicker: 'Rare British Pedigree Imports',
    title: 'The Serene Elegance of English Cream Longhairs.',
    description:
      'Prized for angelic, flowing coats and sweet, purring temperaments. Every breeding parent is certified clear of PRA-cord1 and spinal CDDY/IVDD risk mutations.',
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
    litter: 'Constellation Heritage Litter',
    kicker: 'Artisanal Coat Patterns & Ethical Genetics',
    title: 'Striking Silver Dapples with Zero Genetic Compromise.',
    description:
      'Raised through the Puppy Culture protocol with early neurological stimulation (ENS). Striking marbled silver swirl coats paired with confident, playful family affection.',
    highlightBadge: 'Silver Dapple Swirl · Hazel Eyes · Pre-Microchipped',
    trustPoints: [
      '100% Genetic Health Screened',
      'Puppy Culture & Bio-Sensor ENS Socialized',
      'Door-to-Airport White-Glove Handover',
    ],
  },
];

const SLIDE_DURATION = 6500; // 6.5s per slide

export default function Hero({
  onBrowsePuppies,
  onAdoptionProcess,
  onOpenReservation,
}: HeroProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const progressIntervalRef = useRef<NodeJS.Timeout | null>(null);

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

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') goToNextSlide();
      if (e.key === 'ArrowLeft') goToPrevSlide();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [goToNextSlide, goToPrevSlide]);

  // Auto-play timer with progress ticker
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
      aria-label="Hero Showcase Revolution Slider"
      className="relative w-full h-[calc(100vh-80px)] min-h-[560px] max-h-[820px] bg-[#1A1009] overflow-hidden select-none border-b border-[#3D281B]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* 1. Full-Cover Slide Background Images with Smooth Cross-Fade */}
      <AnimatePresence initial={false} mode="sync">
        <motion.div
          key={activeSlide.id}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0 z-0"
        >
          <Image
            src={activeSlide.image}
            alt={activeSlide.title}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center lg:object-[center_35%]"
            referrerPolicy="no-referrer"
          />

          {/* Measured Scrim & Vignette: Guarantees 4.5:1 text contrast while preserving right puppy visibility */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/65 to-black/30 lg:from-black/85 lg:via-black/55 lg:to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/35" />
        </motion.div>
      </AnimatePresence>

      {/* 2. Slide Content Layer (Fits within viewport without vertical scroll) */}
      <div className="relative z-10 h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-between py-6 sm:py-8 lg:py-10">
        {/* Top Slide Meta Bar */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-[#E5C158] bg-black/40 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10">
            <span className="w-2 h-2 rounded-full bg-[#E5C158]" />
            <span>{activeSlide.kicker}</span>
          </div>

          <div className="flex items-center gap-2 bg-black/40 backdrop-blur-md px-3 py-1 rounded-full border border-white/10 text-white/90 text-xs">
            <span className="font-mono tabular-nums text-[#E5C158]">
              0{currentSlide + 1}
            </span>
            <span className="text-white/40">/</span>
            <span className="font-mono tabular-nums text-white/60">
              0{SLIDES.length}
            </span>
            <button
              onClick={() => setIsPaused(!isPaused)}
              aria-label={isPaused ? 'Play slide rotation' : 'Pause slide rotation'}
              className="ml-2 p-1 hover:text-[#E5C158] transition-colors cursor-pointer"
            >
              {isPaused ? <Play className="w-3 h-3" /> : <Pause className="w-3 h-3" />}
            </button>
          </div>
        </div>

        {/* Center Editorial Headlines & CTAs */}
        <div className="max-w-2xl lg:max-w-3xl my-auto space-y-4 sm:space-y-5">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSlide.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="space-y-4"
            >
              {/* Highlight Tag */}
              <div className="inline-flex items-center gap-1.5 text-xs text-[#EFE6DC] bg-white/10 backdrop-blur-md px-3 py-1 rounded-md border border-white/15">
                <Sparkles className="w-3.5 h-3.5 text-[#E5C158]" />
                <span>Featured: {activeSlide.highlightBadge}</span>
              </div>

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

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-3">
                <button
                  onClick={onBrowsePuppies}
                  className="px-6 py-3 bg-[#E5C158] hover:bg-[#D4AF37] text-[#21130B] text-xs sm:text-sm font-bold rounded-md shadow-lg transition-all text-center cursor-pointer"
                >
                  View Available Puppies
                </button>
                <button
                  onClick={onOpenReservation}
                  className="px-6 py-3 bg-black/50 hover:bg-black/70 text-white text-xs sm:text-sm font-semibold rounded-md border border-white/25 backdrop-blur-sm transition-colors text-center cursor-pointer"
                >
                  Reserve Puppy or Join Waitlist
                </button>
                <button
                  onClick={onAdoptionProcess}
                  className="px-4 py-3 text-xs sm:text-sm text-[#EFE6DC] hover:text-white underline underline-offset-4 transition-colors text-center cursor-pointer"
                >
                  How Adoption Works →
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom Rev Slider Control Dock */}
        <div className="pt-4 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          {/* Slide Selector Tabs with Live Progress Bar */}
          <div className="flex items-center gap-2 sm:gap-3 flex-1 max-w-md">
            {SLIDES.map((slide, idx) => {
              const isActive = currentSlide === idx;
              return (
                <button
                  key={slide.id}
                  onClick={() => goToSlide(idx)}
                  className="flex-1 group text-left cursor-pointer focus:outline-none"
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
                    <span className="hidden sm:inline text-white/40 text-[10px]">
                      0{idx + 1}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Navigation Chevron Controls */}
          <div className="flex items-center gap-2 self-end sm:self-auto">
            <button
              onClick={goToPrevSlide}
              aria-label="Previous slide"
              className="p-2 sm:p-2.5 rounded-full bg-black/40 hover:bg-black/70 text-white border border-white/20 backdrop-blur-md transition-all hover:scale-105 active:scale-95 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
            <button
              onClick={goToNextSlide}
              aria-label="Next slide"
              className="p-2 sm:p-2.5 rounded-full bg-black/40 hover:bg-black/70 text-white border border-white/20 backdrop-blur-md transition-all hover:scale-105 active:scale-95 cursor-pointer"
            >
              <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
