import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, BookOpen, Clock, ShieldCheck } from 'lucide-react';
import PageBreadcrumb from '@/components/PageBreadcrumb';
import { GUIDE_ARTICLES, COAT_SILO_PAGES } from '@/lib/seoData';

const siteUrl = process.env.APP_URL || 'https://royalcrowndachshunds.com';

export const revalidate = 3600;

export const metadata: Metadata = {
  title: 'Dachshund Care, Health & Breed Guides | Royal Crown',
  description:
    'In-depth AKC breeder guides on Dachshund pronunciation, size charts, shedding, potty training, preventing IVDD with ramps & harnesses, and pricing.',
  alternates: {
    canonical: '/guides',
  },
  openGraph: {
    url: '/guides',
    title: 'Dachshund Care, Health & Breed Guides | Royal Crown',
    description:
      'Expert AKC breeder guides covering Miniature vs Standard Dachshund size, health, IVDD prevention, coat shedding, training, and fair breeder pricing.',
  },
};

export default function GuidesIndexPage() {
  const collectionJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        name: 'Royal Crown Dachshund Care, Health & Education Hub',
        url: `${siteUrl}/guides`,
        description:
          'Authoritative articles for Dachshund owners covering IVDD prevention, nutrition, harnesses, ramps, size expectations, and ethical adoption.',
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
          { '@type': 'ListItem', position: 2, name: 'Care & Breed Guides', item: `${siteUrl}/guides` },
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
      <PageBreadcrumb items={[{ label: 'Care & Breed Guides' }]} />

      <section className="py-12 sm:py-16 border-b border-[#E8DFD3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-3xl space-y-4">
            <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#8B4513]">
              <BookOpen className="w-4 h-4" />
              <span>Breeder Education Library · Health, Training &amp; Care</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-serif font-bold text-[#2D1B11] text-balance leading-tight">
              Dachshund Care, IVDD Health &amp; Breed Resource Guides
            </h1>
            <p className="text-sm sm:text-base text-[#5A493D] leading-relaxed">
              Practical, science-backed guides written by our preservation breeding team to help your Miniature or Standard Dachshund live a vibrant 14 to 16+ year life. Looking for quick answers? Visit our{' '}
              <Link href="/faq" className="text-[#8B4513] font-semibold underline underline-offset-4 hover:text-[#2D1B11]">
                Breeder &amp; Adoption FAQ
              </Link>{' '}
              or explore{' '}
              <Link href="/puppies" className="text-[#2D1B11] font-semibold underline underline-offset-4 hover:text-[#8B4513]">
                available Dachshund puppies for sale
              </Link>
              .
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {GUIDE_ARTICLES.map((article) => (
              <article
                key={article.slug}
                className="bg-white rounded-xl border border-[#E8DFD3] p-6 flex flex-col justify-between space-y-5 hover:shadow-md transition-all"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs text-[#8B4513] font-semibold">
                    <span>{article.category}</span>
                    <span className="inline-flex items-center gap-1 text-[#7A6A5E] font-normal">
                      <Clock className="w-3.5 h-3.5" />
                      {article.readTime}
                    </span>
                  </div>
                  <Link href={`/guides/${article.slug}`}>
                    <h2 className="font-serif font-bold text-xl text-[#2D1B11] hover:text-[#8B4513] transition-colors leading-snug">
                      {article.h1}
                    </h2>
                  </Link>
                  <p className="text-xs sm:text-sm text-[#5A493D] leading-relaxed">
                    {article.subtitle}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#F2ECE3] flex items-center justify-between">
                  <span className="text-[11px] text-[#7A6A5E]">
                    Updated {article.updatedDate}
                  </span>
                  <Link
                    href={`/guides/${article.slug}`}
                    className="min-h-[48px] inline-flex items-center gap-1.5 text-xs font-semibold text-[#8B4513] hover:text-[#2D1B11]"
                  >
                    <span>Read Guide</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {/* Cross-Silo Hub Banner */}
          <div className="p-6 sm:p-8 bg-[#F5EFE6] border border-[#E0D3C1] rounded-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#2D5A27]">
                <ShieldCheck className="w-4 h-4" />
                <span>Compare Coats &amp; Nationwide Delivery</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#2D1B11]">
                Ready to Choose Your Coat Variety or Check Delivery Rates?
              </h2>
              <p className="text-xs sm:text-sm text-[#5A493D]">
                Explore our dedicated lineage pages or find a health-tested companion shipped via flight nanny to your state.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href={`/coats/${COAT_SILO_PAGES[0].slug}`}
                className="min-h-[48px] px-5 py-3 bg-white hover:bg-[#FAF8F5] border border-[#D8CEBE] text-xs font-semibold text-[#2D1B11] rounded-md inline-flex items-center transition-colors"
              >
                Explore Coat Varieties
              </Link>
              <Link
                href="/puppies/near-me"
                className="min-h-[48px] px-5 py-3 bg-[#2D1B11] hover:bg-[#4A2E1B] text-white text-xs font-semibold rounded-md inline-flex items-center transition-colors"
              >
                Puppies Near Me (50 States)
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
