'use client';

import Image from 'next/image';
import { ShieldCheck, Heart, Award, Stethoscope, Users, MapPin, CheckCircle2 } from 'lucide-react';

interface AboutUsProps {
  onExploreAvailable: () => void;
}

export default function AboutUs({ onExploreAvailable }: AboutUsProps) {
  const values = [
    {
      title: 'Spinal Health & IVDD Research',
      description:
        'Dachshunds are susceptible to intervertebral disc disease (IVDD). We genetic-test all breeding lines for CDDY (Chondrodystrophy) and select exclusively for strong dorsal musculature, balanced rib-to-loin proportions, and low Coefficient of Inbreeding (COI).',
      icon: Stethoscope,
    },
    {
      title: 'Zero-Kennel Family Socialization',
      description:
        'Our dogs do not live in outdoor cages or concrete runs. They reside inside our temperature-controlled home and sleep near our family, roaming across 40 rolling acres of Texas Hill Country grass.',
      icon: Heart,
    },
    {
      title: 'Early Neurological Stimulation (ENS)',
      description:
        'From Day 3 to Day 16, every puppy undergoes the military Bio-Sensor protocol—five gentle exercises shown to strengthen cardiovascular performance, stress tolerance, and immune resistance.',
      icon: Award,
    },
    {
      title: 'Puppy Culture Enrichment',
      description:
        'Beginning at 3 weeks of age, we introduce puzzle feeders, sound desensitization (thunderstorms, doorbells, vacuum sounds), tactile floor changes, and early litterbox/potty pad training.',
      icon: Users,
    },
  ];

  return (
    <section id="about" className="py-16 sm:py-24 bg-[#F5EFE6] border-b border-[#E0D3C1]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-14">
          <div className="flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-[#8B4513] mb-2">
            <span>Our Heritage & Philosophy</span>
            <span aria-hidden="true">·</span>
            <span>Founded in 2011</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#2D1B11] text-balance">
            Fifteen Years of Ethical Breeding in the United States
          </h2>
          <p className="text-sm sm:text-base text-[#5A493D] mt-3 leading-relaxed">
            Von Heritage Dachshunds was established with a singular mission: to safeguard the classical German Dachshund standard while elevating health screening, temperament, and lifetime adopter partnership to the highest standard in America.
          </p>
        </div>

        {/* 2-Column Estate Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center mb-16">
          <div className="lg:col-span-6 relative rounded-2xl overflow-hidden border border-[#E0D3C1] shadow-lg aspect-[16/10] bg-[#FAF8F5]">
            <Image
              src="/images/estate.jpg"
              alt="Von Heritage Dachshund Estate in Texas Hill Country"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-center"
              referrerPolicy="no-referrer"
            />
            <div className="absolute bottom-3 left-3 right-3 bg-[#FAF8F5]/90 backdrop-blur-md px-3.5 py-2.5 rounded-lg border border-[#E8DFD3] text-xs text-[#2D1B11] flex items-center justify-between">
              <span className="font-semibold flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-[#8B4513]" />
                Wildridge Hill Country Estate · Fredericksburg, TX
              </span>
              <span className="text-[#6B5A4E]">40 Rolling Acres</span>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#2D1B11] text-balance">
              Where Open Pastures Meet Loving Family Care
            </h3>
            <p className="text-xs sm:text-sm text-[#5A493D] leading-relaxed">
              Located outside of Fredericksburg, Texas, our main estate provides wide-open exercise yards with double-fenced perimeter safety and shaded live oak groves. Our satellite breeding facility in Wooster, Ohio provides Midwestern families with convenient proximity for in-person pickups.
            </p>
            <p className="text-xs sm:text-sm text-[#5A493D] leading-relaxed">
              We maintain strict limits on our breeding mothers—never breeding before two years of age, ensuring complete OFA and genetic clearances, and retiring our dams into cherished forever family homes after three litters.
            </p>

            <div className="pt-2 grid grid-cols-2 gap-4 text-xs">
              <div className="p-3 bg-white rounded-lg border border-[#E8DFD3]">
                <div className="font-bold text-[#2D1B11] text-lg font-serif">100%</div>
                <div className="text-[#6B5A4E]">Genetic Screening Passed Prior to Breeding</div>
              </div>
              <div className="p-3 bg-white rounded-lg border border-[#E8DFD3]">
                <div className="font-bold text-[#2D1B11] text-lg font-serif">10 Years</div>
                <div className="text-[#6B5A4E]">Comprehensive Health Warranty Provided</div>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Pillars of Excellence */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((val, idx) => {
            const Icon = val.icon;
            return (
              <div
                key={idx}
                className="bg-white p-6 rounded-xl border border-[#E8DFD3] space-y-3 hover:shadow-md transition-shadow flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="p-2.5 bg-[#FAF8F5] w-fit rounded-lg border border-[#E8DFD3]">
                    <Icon className="w-5 h-5 text-[#8B4513]" />
                  </div>
                  <h4 className="font-serif font-bold text-lg text-[#2D1B11]">
                    {val.title}
                  </h4>
                  <p className="text-xs text-[#5A493D] leading-relaxed">
                    {val.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Dedicated Team Callout */}
        <div className="mt-14 bg-white rounded-2xl border border-[#E8DFD3] p-6 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#8B4513]">
              USA Licensed Care Staff & Resident DVM
            </span>
            <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#2D1B11]">
              Meet Our Caretakers & Veterinary Advisory Board
            </h3>
            <p className="text-xs sm:text-sm text-[#5A493D] max-w-2xl leading-relaxed">
              Our team consists of full-time whelping specialists, certified canine flight attendants, and consulting licensed veterinarians who inspect our facility and oversee neonatal development every single week.
            </p>
          </div>
          <button
            onClick={onExploreAvailable}
            className="px-6 py-3 bg-[#2D1B11] hover:bg-[#4A2E1B] text-white text-xs sm:text-sm font-semibold rounded-md shadow-xs whitespace-nowrap cursor-pointer transition-colors"
          >
            Browse Available Litters
          </button>
        </div>
      </div>
    </section>
  );
}
