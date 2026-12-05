import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, Check, ShieldCheck, BookOpen } from 'lucide-react';
import PageBreadcrumb from '@/components/PageBreadcrumb';
import { COAT_SILO_PAGES, GUIDE_ARTICLES } from '@/lib/seoData';
import { PUPPIES_DATA, type Puppy } from '@/lib/puppyData';
import { buildPageMetadata } from '@/lib/seoMetadata';
import {
  generateBreadcrumbSchema,
  generateCollectionSchema,
  generateFaqSchema,
  wrapSchemaGraph,
} from '@/lib/schemaGenerator';
import JsonLd from '@/components/JsonLd';

export const revalidate = 3600;

interface CoatSiloPageProps {
  params: Promise<{ slug: string }>;
}

const COAT_IMAGE_MAP: Record<string, string> = {
  'long-haired-dachshund': '/images/longhair.jpg',
  'english-cream-dachshund': '/images/longhair.jpg',
  'dapple-dachshund': '/images/dapple.jpg',
  'smooth-coat-dachshund': '/images/hero.jpg',
  'wirehaired-dachshund': '/images/wirehair.jpg',
  'piebald-dachshund': '/images/dapple.jpg',
};

function filterPuppiesForSilo(
  coatFilter?: 'Smooth' | 'Longhaired' | 'Wirehaired',
  colorKeywords?: string[]
): Puppy[] {
  return PUPPIES_DATA.filter((puppy) => {
    if (coatFilter && puppy.coatType !== coatFilter) return false;
    if (colorKeywords && colorKeywords.length > 0) {
      return colorKeywords.some((kw) =>
        puppy.colorPattern.toLowerCase().includes(kw.toLowerCase())
      );
    }
    return true;
  });
}

export async function generateStaticParams() {
  return COAT_SILO_PAGES.map((silo) => ({
    slug: silo.slug,
  }));
}

export async function generateMetadata({
  params,
}: CoatSiloPageProps): Promise<Metadata> {
  const { slug } = await params;
  const silo = COAT_SILO_PAGES.find((c) => c.slug === slug);

  if (!silo) {
    return buildPageMetadata({
      title: 'Coat Variety Not Found | Royal Crown Dachshunds',
      description: 'Explore AKC Smooth, Longhaired, Wirehaired & Dapple Dachshund puppies for sale.',
      canonicalPath: '/coats',
    });
  }

  const coverImage = COAT_IMAGE_MAP[silo.slug] || '/images/hero.jpg';

  return buildPageMetadata({
    title: silo.titleTag,
    description: silo.metaDescription,
    canonicalPath: `/coats/${silo.slug}`,
    image: coverImage,
    imageAlt: silo.h1,
  });
}

export default async function CoatSiloDetailPage({ params }: CoatSiloPageProps) {
  const { slug } = await params;
  const silo = COAT_SILO_PAGES.find((c) => c.slug === slug);

  if (!silo) {
    notFound();
  }

  const matchingPuppies = filterPuppiesForSilo(
    silo.coatFilter,
    silo.colorKeywords
  );
  const coverImage = COAT_IMAGE_MAP[silo.slug] || '/images/hero.jpg';
  const relatedGuides = GUIDE_ARTICLES.filter((g) =>
    silo.relatedGuideSlugs.includes(g.slug)
  );
  const siblingCoats = COAT_SILO_PAGES.filter((c) => c.slug !== silo.slug);

  const coatFaqs = [
    {
      question: `Are your ${silo.coatFilter || 'specialty pattern'} Dachshund puppies genetically tested for IVDD and PRA?`,
      answer:
        'Yes. Every sire and dam undergoes OFA Cardiac, Patella, CAER Eye, PRA-cord1, and spinal CDDY/IVDD screening prior to pairing, and every puppy includes a written 10-year hereditary health warranty.',
    },
    {
      question: `Can I reserve a ${silo.coatFilter || 'specialty pattern'} Dachshund puppy for delivery outside Texas or Ohio?`,
      answer:
        'Yes. We deliver nationwide to all 50 US states via our zero-cargo In-Cabin Flight Nanny service or private ground transport, alongside Estate VIP Pickup ($150 - $250) in Fredericksburg, TX and Wooster, OH.',
    },
  ];

  const jsonLd = wrapSchemaGraph([
    generateCollectionSchema({
      name: silo.h1,
      description: silo.metaDescription,
      path: `/coats/${silo.slug}`,
      puppies: matchingPuppies,
    }),
    generateFaqSchema(coatFaqs),
    generateBreadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Coat Varieties', path: '/coats' },
      { name: silo.h1, path: `/coats/${silo.slug}` },
    ]),
  ]);

  return (
    <div className="bg-[#FAF8F5]">
      <JsonLd data={jsonLd} />
      <PageBreadcrumb
        items={[
          { label: 'Coat Varieties', href: '/coats' },
          { label: silo.h1 },
        ]}
      />

      {/* Silo Hero Header */}
      <section className="py-12 sm:py-16 border-b border-[#E8DFD3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="text-xs font-semibold tracking-wider text-[#8B4513]">
                {silo.kicker}
              </div>
              <h1 className="text-3xl sm:text-5xl font-serif font-bold text-[#2D1B11] text-balance leading-tight">
                {silo.h1}
              </h1>
              <p className="text-sm sm:text-base text-[#5A493D] leading-relaxed max-w-2xl">
                {silo.intro}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  href="#matching-puppies"
                  className="min-h-[48px] px-6 py-3 bg-[#2D1B11] hover:bg-[#4A2E1B] text-white text-xs sm:text-sm font-semibold rounded-md inline-flex items-center justify-center transition-colors"
                >
                  View Matching Puppies ({matchingPuppies.length})
                </Link>
                <Link
                  href="/reserve?type=waitlist"
                  className="min-h-[48px] px-5 py-3 bg-white hover:bg-[#F5EFE6] text-[#2D1B11] border border-[#D8CEBE] text-xs sm:text-sm font-semibold rounded-md inline-flex items-center justify-center transition-colors"
                >
                  Join Upcoming Litter Waitlist
                </Link>
                <Link
                  href="/puppies/near-me"
                  className="min-h-[48px] px-4 py-3 text-xs sm:text-sm font-semibold text-[#8B4513] hover:underline inline-flex items-center"
                >
                  50-State Delivery Options →
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-[#E0D3C1] shadow-md bg-[#F5EFE6]">
                <Image
                  src={coverImage}
                  alt={silo.h1}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover object-center"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Matching Puppies Grid */}
      <section
        id="matching-puppies"
        className="py-12 sm:py-16 bg-[#F5EFE6] border-b border-[#E0D3C1]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#E0D3C1] pb-6">
            <div>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#2D1B11]">
                Current &amp; Recent Puppies in This Lineage
              </h2>
              <p className="text-xs sm:text-sm text-[#5A493D] mt-1">
                Every puppy arrives with AKC paperwork, ISO microchip, veterinary clearance, and our 10-year health guarantee.
              </p>
            </div>
            <Link
              href="/puppies"
              className="min-h-[48px] inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#8B4513] hover:text-[#2D1B11]"
            >
              <span>Filter Full Catalog</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {matchingPuppies.length === 0 ? (
            <div className="bg-white rounded-xl border border-[#E8DFD3] p-8 text-center space-y-3">
              <p className="text-base font-serif font-bold text-[#2D1B11]">
                Upcoming Planned Litters Accepting Reservations
              </p>
              <p className="text-xs sm:text-sm text-[#5A493D] max-w-xl mx-auto">
                Our current babies in this coat/color are placed or reserving via waitlist. Place a refundable priority deposit to secure 1st or 2nd pick on our next pairing.
              </p>
              <Link
                href="/reserve?type=waitlist"
                className="min-h-[48px] inline-flex items-center justify-center px-6 py-3 bg-[#2D1B11] text-white text-xs sm:text-sm font-semibold rounded-md hover:bg-[#4A2E1B] transition-colors"
              >
                Reserve Next Litter Priority ($500)
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {matchingPuppies.map((puppy) => {
                const isAvailable = puppy.status === 'Available';
                return (
                  <article
                    key={puppy.id}
                    className="group bg-white rounded-xl border border-[#E8DFD3] overflow-hidden flex flex-col transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5"
                  >
                    <Link
                      href={`/puppies/${puppy.slug}`}
                      className="relative aspect-[4/3] bg-[#F5EFE6] overflow-hidden block"
                    >
                      <Image
                        src={puppy.image}
                        alt={`${puppy.name} - ${puppy.size} ${puppy.coatType} ${puppy.colorPattern} Dachshund puppy for sale`}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute top-3 left-3 bg-[#FAF8F5]/95 px-2.5 py-1 rounded text-xs font-semibold text-[#2D1B11] border border-[#E0D3C1]">
                        {isAvailable ? 'Available' : puppy.status}
                      </div>
                      <div className="absolute top-3 right-3 bg-[#FAF8F5]/95 px-2 py-1 rounded text-xs text-[#5A493D] border border-[#E0D3C1]">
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
                          <span>{puppy.size} (~{puppy.estimatedWeight})</span>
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
                          className="min-h-[48px] py-2 px-3 text-xs font-semibold text-[#2D1B11] bg-[#FAF8F5] hover:bg-[#F2ECE3] border border-[#D8CEBE] rounded transition-colors flex items-center justify-center text-center"
                        >
                          View Dossier
                        </Link>
                        {isAvailable ? (
                          <Link
                            href={`/reserve?puppy=${puppy.slug}`}
                            className="min-h-[48px] py-2 px-3 text-xs font-semibold rounded transition-colors flex items-center justify-center text-center bg-[#2D1B11] hover:bg-[#4A2E1B] text-white"
                          >
                            Reserve ($500)
                          </Link>
                        ) : (
                          <span className="min-h-[48px] py-2 px-3 text-xs font-semibold rounded flex items-center justify-center text-center bg-stone-200 text-stone-500">
                            {puppy.status}
                          </span>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Editorial Coat Details & Related Guides */}
      <section className="py-12 sm:py-16 border-b border-[#E8DFD3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-8">
            {silo.sections.map((section) => (
              <div key={section.heading} className="space-y-3">
                <h2 className="text-2xl font-serif font-bold text-[#2D1B11]">
                  {section.heading}
                </h2>
                <p className="text-sm sm:text-base text-[#5A493D] leading-relaxed">
                  {section.body}
                </p>
              </div>
            ))}

            <div className="p-6 bg-white rounded-xl border border-[#E8DFD3] flex items-start gap-4">
              <ShieldCheck className="w-6 h-6 text-[#2D5A27] shrink-0 mt-0.5" />
              <div className="space-y-1.5">
                <h3 className="font-serif font-bold text-lg text-[#2D1B11]">
                  10-Year Genetic &amp; IVDD Screening Standard
                </h3>
                <p className="text-xs sm:text-sm text-[#5A493D] leading-relaxed">
                  Every sire and dam is DNA screened via Embark and OFA evaluated prior to pairing. Review our{' '}
                  <Link href="/adoption" className="text-[#8B4513] font-semibold underline underline-offset-4">
                    5-step adoption process
                  </Link>{' '}
                  or estimate{' '}
                  <Link href="/shipping" className="text-[#8B4513] font-semibold underline underline-offset-4">
                    state-by-state flight nanny shipping
                  </Link>
                  .
                </p>
              </div>
            </div>

            <div className="space-y-4 pt-2">
              <h2 className="text-2xl font-serif font-bold text-[#2D1B11]">
                Frequently Asked Questions
              </h2>
              <div className="space-y-3">
                {coatFaqs.map((faq) => (
                  <div
                    key={faq.question}
                    className="bg-white rounded-xl border border-[#E8DFD3] p-5 space-y-1.5"
                  >
                    <h3 className="font-serif font-bold text-base text-[#2D1B11]">
                      {faq.question}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#5A493D] leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <aside className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-xl border border-[#E8DFD3] p-6 space-y-4">
              <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#8B4513]">
                <BookOpen className="w-4 h-4" />
                <span>Recommended Breed &amp; Care Guides</span>
              </div>
              <div className="space-y-3">
                {relatedGuides.map((guide) => (
                  <Link
                    key={guide.slug}
                    href={`/guides/${guide.slug}`}
                    className="block p-4 rounded-lg bg-[#FAF8F5] hover:bg-[#F2ECE3] border border-[#E8DFD3] transition-colors"
                  >
                    <div className="text-[11px] font-semibold text-[#8B4513]">
                      {guide.category} · {guide.readTime}
                    </div>
                    <div className="font-serif font-bold text-base text-[#2D1B11] mt-1">
                      {guide.h1}
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl border border-[#E8DFD3] p-6 space-y-4">
              <h3 className="font-serif font-bold text-lg text-[#2D1B11]">
                Explore Other Dachshund Coats
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2">
                {siblingCoats.map((other) => (
                  <Link
                    key={other.slug}
                    href={`/coats/${other.slug}`}
                    className="min-h-[48px] px-4 py-2.5 rounded-lg bg-[#FAF8F5] hover:bg-[#F2ECE3] border border-[#E8DFD3] flex items-center justify-between text-xs font-semibold text-[#2D1B11] transition-colors"
                  >
                    <span>{other.h1}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#8B4513] shrink-0" />
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
