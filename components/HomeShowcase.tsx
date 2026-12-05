'use client';

import Image from 'next/image';
import Link from 'next/link';
import { PUPPIES_DATA } from '@/lib/puppyData';
import { ArrowRight, Check, MapPin, ShieldCheck } from 'lucide-react';

const COAT_CATEGORIES = [
  {
    name: 'Smooth Coat',
    subtitle: 'Classic Shaded Red & Black/Tan',
    description: 'Velvety, low-maintenance coat with bold silhouette and classic German proportions.',
    image: '/images/hero.jpg',
    href: '/coats/smooth-coat-dachshund',
    count: PUPPIES_DATA.filter((p) => p.coatType === 'Smooth').length,
  },
  {
    name: 'Longhaired & English Cream',
    subtitle: 'Silky UK & European Bloodlines',
    description: 'Flowing feathering across ears and chest paired with serene, gentle temperaments.',
    image: '/images/longhair.jpg',
    href: '/coats/english-cream-dachshund',
    count: PUPPIES_DATA.filter((p) => p.coatType === 'Longhaired').length,
  },
  {
    name: 'Miniature Wirehaired',
    subtitle: 'Distinguished Whiskers & Wild Boar',
    description: 'Charming, hardy companions featuring expressive eyebrows and protective dense coats.',
    image: '/images/wirehair.jpg',
    href: '/coats/wirehaired-dachshund',
    count: PUPPIES_DATA.filter((p) => p.coatType === 'Wirehaired').length,
  },
  {
    name: 'Dapple & Piebald',
    subtitle: 'Marbled Silver & Patched Patterns',
    description: 'Ethically paired single-dapple genetics with zero compromise on vision or hearing.',
    image: '/images/dapple.jpg',
    href: '/coats/dapple-dachshund',
    count: PUPPIES_DATA.filter(
      (p) => p.colorPattern.includes('Dapple') || p.colorPattern.includes('Piebald')
    ).length,
  },
];

export default function HomeShowcase() {
  const featuredPuppies = PUPPIES_DATA.filter((p) => p.status === 'Available').slice(0, 3);

  return (
    <>
      {/* 1. Shop by Coat & Variety (WooCommerce Category Grid) */}
      <section className="py-16 sm:py-20 bg-[#FAF8F5] border-b border-[#E8DFD3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-10 border-b border-[#E8DFD3]">
            <div>
              <div className="text-xs font-semibold tracking-wider text-[#8B4513] mb-2">
                Curated Pedigree Collections · Texas &amp; Ohio Estates
              </div>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#2D1B11] text-balance">
                Dachshund Puppies for Sale by Coat &amp; Lineage
              </h2>
              <p className="text-sm sm:text-base text-[#5A493D] mt-2 max-w-2xl">
                Every puppy adheres to the official{' '}
                <a
                  href="https://www.akc.org/dog-breeds/dachshund/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#8B4513] font-medium underline underline-offset-4 hover:text-[#2D1B11]"
                >
                  AKC Dachshund Breed Standard
                </a>{' '}
                and{' '}
                <a
                  href="https://www.dachshundclubofamerica.org/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#8B4513] font-medium underline underline-offset-4 hover:text-[#2D1B11]"
                >
                  Dachshund Club of America
                </a>{' '}
                guidelines. Select a variety below to explore our{' '}
                <Link
                  href="/coats/english-cream-dachshund"
                  className="text-[#2D1B11] font-medium underline underline-offset-4 hover:text-[#8B4513]"
                >
                  English Cream Longhaired
                </Link>
                ,{' '}
                <Link
                  href="/coats/long-haired-dachshund"
                  className="text-[#2D1B11] font-medium underline underline-offset-4 hover:text-[#8B4513]"
                >
                  Mini Longhaired
                </Link>
                , and{' '}
                <Link
                  href="/coats/dapple-dachshund"
                  className="text-[#2D1B11] font-medium underline underline-offset-4 hover:text-[#8B4513]"
                >
                  Silver Dapple
                </Link>{' '}
                litters.
              </p>
            </div>
            <Link
              href="/puppies"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#2D1B11] hover:text-[#8B4513] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Shop All Dachshund Puppies for Sale</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-10">
            {COAT_CATEGORIES.map((category) => (
              <Link
                key={category.name}
                href={category.href}
                className="group bg-white rounded-xl border border-[#E8DFD3] overflow-hidden flex flex-col transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5"
              >
                <div className="relative aspect-[4/3] bg-[#F5EFE6] overflow-hidden">
                  <Image
                    src={category.image}
                    alt={category.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                  <div>
                    <div className="text-xs text-[#7A6A5E] mb-1">
                      {category.count} {category.count === 1 ? 'Puppy' : 'Puppies'} in Lineage
                    </div>
                    <h3 className="font-serif font-bold text-lg text-[#2D1B11] group-hover:text-[#8B4513] transition-colors">
                      {category.name}
                    </h3>
                    <div className="text-xs font-medium text-[#8B4513] mt-0.5">
                      {category.subtitle}
                    </div>
                    <p className="text-xs text-[#5A493D] mt-2 leading-relaxed line-clamp-2">
                      {category.description}
                    </p>
                  </div>
                  <div className="pt-2 border-t border-[#F2ECE3] flex items-center justify-between text-xs font-semibold text-[#2D1B11]">
                    <span>Browse Variety</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Featured Available Puppies Preview */}
      <section className="py-16 sm:py-20 bg-[#F5EFE6] border-b border-[#E0D3C1]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#E0D3C1]">
            <div>
              <div className="text-xs font-semibold tracking-wider text-[#8B4513] mb-2">
                Ready for Placement · Health Screened &amp; Microchipped
              </div>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#2D1B11] text-balance">
                Featured Dachshund Puppies for Sale
              </h2>
              <p className="text-sm sm:text-base text-[#5A493D] mt-2 max-w-2xl">
                Preview our current miniature and standard Dachshund puppies for sale ready for loving US homes. Review our{' '}
                <Link
                  href="/adoption"
                  className="text-[#2D1B11] font-medium underline underline-offset-4 hover:text-[#8B4513]"
                >
                  5-step adoption process
                </Link>{' '}
                or secure your placement in our{' '}
                <Link
                  href="/reserve"
                  className="text-[#2D1B11] font-medium underline underline-offset-4 hover:text-[#8B4513]"
                >
                  online reservation portal
                </Link>
                .
              </p>
            </div>
            <Link
              href="/puppies"
              className="px-6 py-3 bg-[#2D1B11] hover:bg-[#4A2E1B] text-white text-xs sm:text-sm font-semibold rounded-md shadow-xs transition-colors whitespace-nowrap shrink-0 text-center"
            >
              View All {PUPPIES_DATA.length} Puppies →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-10">
            {featuredPuppies.map((puppy) => (
              <article
                key={puppy.id}
                className="group bg-white rounded-xl border border-[#E8DFD3] overflow-hidden flex flex-col transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5"
              >
                <Link href={`/puppies/${puppy.slug}`} className="relative aspect-[4/3] bg-[#F5EFE6] overflow-hidden block">
                  <Image
                    src={puppy.image}
                    alt={`${puppy.name} - ${puppy.coatType} ${puppy.colorPattern} Dachshund Puppy`}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-3 left-3 bg-[#FAF8F5]/95 backdrop-blur-sm px-2.5 py-1 rounded text-xs font-semibold text-[#2D1B11] border border-[#E0D3C1]">
                    Ready {puppy.readyDate}
                  </div>
                </Link>

                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#7A6A5E] mb-1.5">
                      <span>{puppy.coatType} Coat</span>
                      <span aria-hidden="true">·</span>
                      <span>{puppy.gender}</span>
                      <span aria-hidden="true">·</span>
                      <span>{puppy.size}</span>
                    </div>

                    <div className="flex items-baseline justify-between">
                      <Link href={`/puppies/${puppy.slug}`}>
                        <h3 className="text-xl font-serif font-bold text-[#2D1B11] group-hover:text-[#8B4513] transition-colors">
                          {puppy.name}
                        </h3>
                      </Link>
                      <span className="text-lg font-serif font-bold text-[#2D1B11] tabular-nums">
                        ${puppy.price.toLocaleString()}
                      </span>
                    </div>

                    <div className="text-xs font-medium text-[#8B4513] mt-0.5">
                      {puppy.colorPattern} · {puppy.litterName}
                    </div>

                    <p className="text-xs text-[#5A493D] mt-2.5 line-clamp-2 leading-relaxed">
                      {puppy.personality}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#F2ECE3] flex items-center justify-between text-[11px]">
                    <span className="text-[#2D5A27] font-medium flex items-center gap-1">
                      <Check className="w-3.5 h-3.5" /> IVDD/CDDY &amp; PRA Cleared
                    </span>
                    <span className="text-[#6B5A4E]">Deposit: ${puppy.depositAmount}</span>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <Link
                      href={`/puppies/${puppy.slug}`}
                      className="w-full py-2 px-3 text-xs font-semibold text-[#2D1B11] bg-[#FAF8F5] hover:bg-[#F2ECE3] border border-[#D8CEBE] rounded transition-colors text-center"
                    >
                      View Dossier
                    </Link>
                    <Link
                      href={`/reserve?puppy=${puppy.slug}`}
                      className="w-full py-2 px-3 text-xs font-semibold bg-[#2D1B11] hover:bg-[#4A2E1B] text-white rounded transition-colors text-center"
                    >
                      Reserve ($500)
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Estate Heritage & White-Glove Delivery Overview */}
      <section className="py-16 sm:py-20 bg-[#FAF8F5] border-b border-[#E8DFD3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-6 relative rounded-2xl overflow-hidden border border-[#E0D3C1] shadow-md min-h-[340px] bg-[#F5EFE6]">
              <Image
                src="/images/estate.jpg"
                alt="Royal Crown Dachshunds Hill Country Estate"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center lg:h-full"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-3 left-3 right-3 bg-[#FAF8F5]/95 backdrop-blur-md px-4 py-2.5 rounded-lg border border-[#E8DFD3] text-xs text-[#2D1B11] flex items-center justify-between">
                <span className="font-semibold flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-[#8B4513]" />
                  Fredericksburg, TX &amp; Wooster, OH
                </span>
                <span className="text-[#6B5A4E]">Est. 2011</span>
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
              <div className="text-xs font-semibold tracking-wider text-[#8B4513]">
                Why Families Trust Royal Crown Dachshunds
              </div>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#2D1B11] text-balance">
                Ethical Dachshund Puppies for Sale: Zero Kennels &amp; Full Genetic Clarity
              </h2>
              <p className="text-sm sm:text-base text-[#5A493D] leading-relaxed">
                Every companion among our{' '}
                <Link
                  href="/puppies"
                  className="text-[#2D1B11] font-semibold underline underline-offset-4 hover:text-[#8B4513]"
                >
                  available Dachshund puppies for sale
                </Link>{' '}
                is raised inside our home across 40 rolling acres in the Texas Hill Country and Ohio Valley. Parents pass{' '}
                <a
                  href="https://ofa.org/chic-programs/browse-by-breed/?breed=DH"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#8B4513] font-medium underline underline-offset-4 hover:text-[#2D1B11]"
                >
                  OFA Dachshund CHIC health clearances
                </a>
                , and puppies travel safely via our{' '}
                <Link
                  href="/shipping"
                  className="text-[#2D1B11] font-semibold underline underline-offset-4 hover:text-[#8B4513]"
                >
                  50-state in-cabin flight nanny service
                </Link>
                .
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs pt-2">
                <div className="p-4 bg-white rounded-xl border border-[#E8DFD3] space-y-1">
                  <div className="font-serif font-bold text-base text-[#2D1B11] flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-[#2D5A27]" />
                    <span>10-Year Health Warranty</span>
                  </div>
                  <p className="text-[#6B5A4E] leading-relaxed">
                    Written coverage against hereditary PRA, spinal CDDY/IVDD, and congenital conditions.
                  </p>
                </div>
                <div className="p-4 bg-white rounded-xl border border-[#E8DFD3] space-y-1">
                  <div className="font-serif font-bold text-base text-[#2D1B11]">
                    In-Cabin Flight Nanny
                  </div>
                  <p className="text-[#6B5A4E] leading-relaxed">
                    Personal hand-delivery inside passenger cabins to any major US airport—never cargo.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  href="/puppies/near-me"
                  className="min-h-[48px] px-5 py-2.5 bg-[#2D1B11] hover:bg-[#4A2E1B] text-white text-xs sm:text-sm font-semibold rounded-md inline-flex items-center transition-colors"
                >
                  Puppies Near Me (50 States)
                </Link>
                <Link
                  href="/guides"
                  className="min-h-[48px] px-5 py-2.5 bg-white hover:bg-[#F5EFE6] text-[#2D1B11] border border-[#D8CEBE] text-xs sm:text-sm font-semibold rounded-md inline-flex items-center transition-colors"
                >
                  Care &amp; IVDD Guides
                </Link>
                <Link
                  href="/shipping"
                  className="min-h-[48px] px-4 py-2.5 text-xs sm:text-sm text-[#8B4513] hover:underline font-medium inline-flex items-center"
                >
                  Check State Delivery Rates →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
