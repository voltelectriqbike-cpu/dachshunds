'use client';

import { ShieldCheck, Award, Plane, HeartHandshake } from 'lucide-react';

export default function TrustBar() {
  return (
    <section aria-label="Certifications and Guarantees" className="bg-[#F5EFE6] border-b border-[#E0D3C1] py-6 sm:py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-[#2D1B11]">
              <Award className="w-5 h-5 text-[#8B4513] shrink-0" />
              <span className="font-serif font-bold text-base sm:text-lg text-[#2D1B11]">
                USDA Licensed
              </span>
            </div>
            <p className="text-xs text-[#6B5A4E] leading-relaxed">
              Class A License #74-A-1892 with regular unannounced state inspections.
            </p>
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-2 text-[#2D1B11]">
              <ShieldCheck className="w-5 h-5 text-[#2D5A27] shrink-0" />
              <span className="font-serif font-bold text-base sm:text-lg text-[#2D1B11]">
                10-Year Warranty
              </span>
            </div>
            <p className="text-xs text-[#6B5A4E] leading-relaxed">
              Written guarantee covering spinal (IVDD), PRA, and hereditary genetics.
            </p>
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-2 text-[#2D1B11]">
              <Plane className="w-5 h-5 text-[#8B4513] shrink-0" />
              <span className="font-serif font-bold text-base sm:text-lg text-[#2D1B11]">
                100% In-Cabin Nanny
              </span>
            </div>
            <p className="text-xs text-[#6B5A4E] leading-relaxed">
              Zero cargo hold policy. Hand-carried on lap inside passenger cabin.
            </p>
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-2 text-[#2D1B11]">
              <HeartHandshake className="w-5 h-5 text-[#C5A059] shrink-0" />
              <span className="font-serif font-bold text-base sm:text-lg text-[#2D1B11]">
                AKC H.E.A.R.T.
              </span>
            </div>
            <p className="text-xs text-[#6B5A4E] leading-relaxed">
              Health, Education, Accountability, Responsibility, and Tradition.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
