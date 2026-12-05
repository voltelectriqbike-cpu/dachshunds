'use client';

import Link from 'next/link';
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
              Class A License #74-A-1892 inspected under{' '}
              <a
                href="https://www.aphis.usda.gov/aphis/ourfocus/animalwelfare"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-2 text-[#8B4513] hover:text-[#2D1B11]"
              >
                USDA Animal Care
              </a>{' '}
              welfare standards.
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
              Written guarantee backed by{' '}
              <a
                href="https://ofa.org/chic-programs/browse-by-breed/?breed=DH"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-2 text-[#8B4513] hover:text-[#2D1B11]"
              >
                OFA CHIC
              </a>{' '}
              spinal (IVDD) and PRA genetic screening.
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
              Zero cargo hold policy with{' '}
              <Link
                href="/shipping"
                className="underline underline-offset-2 text-[#8B4513] hover:text-[#2D1B11]"
              >
                50-state flight nanny delivery
              </Link>{' '}
              from Texas.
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
              Verified{' '}
              <a
                href="https://www.akc.org/breeder-programs/akc-bred-with-heart-program/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-2 text-[#8B4513] hover:text-[#2D1B11]"
              >
                AKC Bred with H.E.A.R.T.
              </a>{' '}
              standards for ethical Dachshund puppies for sale.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
