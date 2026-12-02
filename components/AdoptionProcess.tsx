'use client';

import {
  FileText,
  HeartHandshake,
  Video,
  Stethoscope,
  Plane,
  Gift,
  CheckCircle2,
  Sparkles,
  ShieldAlert,
} from 'lucide-react';

interface AdoptionProcessProps {
  onStartApplication: () => void;
}

export default function AdoptionProcess({ onStartApplication }: AdoptionProcessProps) {
  const steps = [
    {
      step: '01',
      title: 'Application & Lifestyle Alignment',
      subtitle: 'Understanding your home & daily rhythm',
      description:
        'Submit our straightforward adoption questionnaire or select an available puppy. Our adoption coordinator contacts you within 24 hours to discuss temperament, household energy, and answer any Dachshund breed questions.',
      highlight: 'Zero pressure · 100% transparent counsel',
      icon: FileText,
    },
    {
      step: '02',
      title: 'Reservation & Official Match',
      subtitle: 'Locking in your dedicated companion',
      description:
        'Place a $500 reservation deposit applied directly to your adoption total. You receive your official Welcome Packet, complete pedigree tree of both parents, and guaranteed placement confirmation.',
      highlight: 'Deposit 100% credited towards adoption balance',
      icon: HeartHandshake,
    },
    {
      step: '03',
      title: 'Weekly 4K Pupdates & Growth Milestones',
      subtitle: 'Early Neurological Stimulation (ENS) in action',
      description:
        'Every Friday, you receive private 4K high-definition video updates and photos of your puppy’s developmental milestones, early crate desensitization, sound habituation, and littermate socialization.',
      highlight: 'Watch your companion grow weeks 3 through 8',
      icon: Video,
    },
    {
      step: '04',
      title: 'Comprehensive Veterinary Health Exam',
      subtitle: 'Triple check before departure clearance',
      description:
        'At 8 weeks, our consulting veterinarian conducts a complete head-to-tail wellness exam, microchips the puppy with prepaid national registry, issues age-appropriate DHPP vaccinations, and drafts the USDA Interstate Travel Certificate.',
      highlight: '10-Year Genetic Health Warranty officially activated',
      icon: Stethoscope,
    },
    {
      step: '05',
      title: 'Gotcha Day: White-Glove Handover',
      subtitle: 'In-cabin flight nanny or private estate pickup',
      description:
        'Meet our certified Flight Nanny at your local airport terminal where your puppy is hand-delivered with zero cargo stress. Alternatively, join us at our Texas Hill Country or Ohio estate for a private handover ceremony.',
      highlight: 'Includes our Deluxe Gotcha Day Welcome Bag',
      icon: Plane,
    },
  ];

  const kitItems = [
    'Official AKC Registration Certificate & Pedigree Tree',
    'Custom Von Heritage scent blanket with mother & siblings’ scent',
    '5 lb bag of Purina Pro Plan Sport puppy kibble & feeding guide',
    'ISO standard 15-digit microchip with pre-paid AKC Reunite registration',
    'Official State Veterinary Health Certificate with vaccine records',
    'Chew-safe teething ring & natural yak cheese training chew',
    'Puppy Culture socialization milestone record book',
    '30 Days of complimentary Trupanion medical pet insurance coverage',
  ];

  return (
    <section id="adoption" className="py-16 sm:py-24 bg-[#F5EFE6] border-b border-[#E0D3C1]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-14">
          <div className="flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-[#8B4513] mb-2">
            <span>Seamless & Humane Placement</span>
            <span aria-hidden="true">·</span>
            <span>Step-by-Step Guidance</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#2D1B11] text-balance">
            The Von Heritage Adoption Journey
          </h2>
          <p className="text-sm sm:text-base text-[#5A493D] mt-3 leading-relaxed">
            From the moment you apply to the day your puppy is gently placed in your arms, our white-glove process is built around low-stress transitions, transparent communication, and lifelong support.
          </p>
        </div>

        {/* 5-Step Process Timeline */}
        <div className="space-y-6">
          {steps.map((item, index) => {
            const IconComponent = item.icon;
            return (
              <div
                key={item.step}
                className="bg-white rounded-xl border border-[#E8DFD3] p-6 sm:p-8 transition-all hover:shadow-md grid grid-cols-1 md:grid-cols-12 gap-6 items-start"
              >
                {/* Step indicator & icon */}
                <div className="md:col-span-3 flex items-center gap-4">
                  <div className="text-3xl sm:text-4xl font-serif font-bold text-[#8B4513] tabular-nums">
                    {item.step}
                  </div>
                  <div className="p-3 bg-[#FAF8F5] border border-[#E8DFD3] rounded-lg text-[#2D1B11]">
                    <IconComponent className="w-6 h-6 text-[#8B4513]" />
                  </div>
                </div>

                {/* Content */}
                <div className="md:col-span-6 space-y-1.5">
                  <h3 className="text-lg sm:text-xl font-serif font-bold text-[#2D1B11]">
                    {item.title}
                  </h3>
                  <div className="text-xs font-semibold text-[#8B4513]">
                    {item.subtitle}
                  </div>
                  <p className="text-xs sm:text-sm text-[#5A493D] leading-relaxed pt-1">
                    {item.description}
                  </p>
                </div>

                {/* Highlight Badge & Callout */}
                <div className="md:col-span-3 flex flex-col justify-between h-full space-y-3 pt-2 md:pt-0 border-t md:border-t-0 md:border-l border-[#F2ECE3] md:pl-6 text-xs">
                  <div className="bg-[#FAF8F5] p-3 rounded-lg border border-[#E8DFD3] text-[#2D1B11] font-medium">
                    <span className="text-[#2D5A27] font-semibold block mb-0.5">Assurance:</span>
                    {item.highlight}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Welcome Kit Box */}
        <div className="mt-14 bg-white rounded-2xl border border-[#E8DFD3] p-6 sm:p-10 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-3">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#8B4513]">
                <Gift className="w-4 h-4" />
                <span>The Welcome Home Experience</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#2D1B11]">
                Everything Your Puppy Needs for Night One
              </h3>
              <p className="text-xs sm:text-sm text-[#5A493D] leading-relaxed">
                We believe the first 72 hours in your home sets the tone for a lifetime. Every Von Heritage puppy arrives with a comprehensive transition kit curated by canine behaviorists.
              </p>
              <div className="pt-2">
                <button
                  onClick={onStartApplication}
                  className="px-6 py-3 bg-[#2D1B11] hover:bg-[#4A2E1B] text-white text-xs sm:text-sm font-semibold rounded-md shadow-xs transition-colors cursor-pointer"
                >
                  Start Your Adoption Application
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 bg-[#FAF8F5] p-6 rounded-xl border border-[#E8DFD3]">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-[#3D2F26]">
                {kitItems.map((item, i) => (
                  <div key={i} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#2D5A27] shrink-0 mt-0.5" />
                    <span className="leading-snug">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
