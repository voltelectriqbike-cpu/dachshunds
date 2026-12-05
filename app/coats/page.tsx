import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import PageBreadcrumb from '@/components/PageBreadcrumb';
import { COAT_SILO_PAGES } from '@/lib/seoData';
import { PUPPIES_DATA } from '@/lib/puppyData';

const siteUrl = process.env.APP_URL || 'https://royalcrowndachshunds.com';

const COAT_IMAGES: Record<string, string> = {
  'long-haired-dachshund': '/images/longhair.jpg',
  'english-cream-dachshund': '/images/longhair.jpg',
  'dapple-dachshund': '/images/dapple.jpg',
  'smooth-coat-dachshund': '/images/hero.jpg',
  'wirehaired-dachshund': '/images/wirehair.jpg',
  'piebald-dachshund': '/images/dapple.jpg',
};

export const revalidate = 3600;

export const metadata: Metadata = {
  title: 'Dachshund Coat & Color Varieties | AKC Puppies for Sale',
  description:
    'Explore AKC smooth, longhaired, English cream, wirehaired, dapple, and piebald Dachshund puppies for sale. IVDD & PRA screened with 50-state delivery.',
  alternates: {
    canonical: '/coats',
  },
  openGraph: {
    url: '/coats',
    title: 'Dachshund Coat & Color Varieties | AKC Puppies for Sale',
    description:
      'Explore AKC smooth, longhaired, English cream, wirehaired, dapple, and piebald Dachshund puppies for sale with a 10-year genetic guarantee.',
  },
};

export default function CoatsIndexPage() {
  const collectionJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        name: 'Dachshund Puppies for Sale by Coat & Color Lineage',
        url: `${siteUrl}/coats`,
        description:
          'Complete AKC Dachshund coat and color guide covering Smooth, Longhaired, English Cream, Wirehaired, Dapple, and Piebald miniature and standard varieties.',
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
          { '@type': 'ListItem', position: 2, name: 'Coat Varieties', item: `${siteUrl}/coats` },
        ],
      },
    ],
  };

  return (
    <div className="bg-[#FAF8F5]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionJsonLd) }}
      />
      <PageBreadcrumb items={[{ label: 'Coat & Color Varieties' }]} />

      <section className="py-12 sm:py-16 border-b border-[#E8DFD3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-3xl space-y-4">
            <div className="text-xs font-semibold tracking-wider text-[#8B4513]">
              AKC Preservation Breeding · 3 Coat Varieties &amp; Artisanal Patterns
            </div>
            <h1 className="text-3xl sm:text-5xl font-serif font-bold text-[#2D1B11] text-balance leading-tight">
              Dachshund Puppies for Sale by Coat &amp; Color
            </h1>
            <p className="text-sm sm:text-base text-[#5A493D] leading-relaxed">
              Every Dachshund coat carries distinct texture, grooming rhythms, and historical pedigree roots. Select a dedicated variety below to compare genetics, read coat care guidance, and view matching{' '}
              <Link href="/puppies" className="text-[#2D1B11] font-semibold underline underline-offset-4 hover:text-[#8B4513]">
                available Dachshund puppies for sale
              </Link>
              .
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {COAT_SILO_PAGES.map((silo) => {
              const matchingCount = PUPPIES_DATA.filter((p) => {
                if (silo.coatFilter && p.coatType !== silo.coatFilter) return false;
                if (silo.colorKeywords && silo.colorKeywords.length > 0) {
                  return silo.colorKeywords.some((kw) =>
                    p.colorPattern.toLowerCase().includes(kw.toLowerCase())
                  );
                }
                return true;
              }).length;

              return (
                <Link
                  key={silo.slug}
                  href={`/coats/${silo.slug}`}
                  className="group bg-white rounded-xl border border-[#E8DFD3] overflow-hidden flex flex-col transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5"
                >
                  <div className="relative aspect-[4/3] bg-[#F5EFE6] overflow-hidden">
                    <Image
                      src={COAT_IMAGES[silo.slug] || '/images/hero.jpg'}
                      alt={silo.h1}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <div className="text-xs font-medium text-[#8B4513]">
                        {silo.kicker}
                      </div>
                      <h2 className="font-serif font-bold text-xl text-[#2D1B11] group-hover:text-[#8B4513] transition-colors">
                        {silo.h1}
                      </h2>
                      <p className="text-xs sm:text-sm text-[#5A493D] line-clamp-3 leading-relaxed">
                        {silo.intro}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-[#F2ECE3] flex items-center justify-between text-xs font-semibold text-[#2D1B11]">
                      <span className="flex items-center gap-1.5 text-[#2D5A27]">
                        <Check className="w-3.5 h-3.5" />
                        {matchingCount} {matchingCount === 1 ? 'Puppy' : 'Puppies'} in Lineage
                      </span>
                      <span className="inline-flex items-center gap-1 text-[#8B4513]">
                        Explore <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
