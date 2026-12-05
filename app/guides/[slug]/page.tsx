import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, Clock } from 'lucide-react';
import PageBreadcrumb from '@/components/PageBreadcrumb';
import { GUIDE_ARTICLES, COAT_SILO_PAGES } from '@/lib/seoData';

interface GuideDetailPageProps {
  params: Promise<{ slug: string }>;
}

const siteUrl = process.env.APP_URL || 'https://royalcrowndachshunds.com';

export const revalidate = 3600;

export async function generateStaticParams() {
  return GUIDE_ARTICLES.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({
  params,
}: GuideDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = GUIDE_ARTICLES.find((a) => a.slug === slug);

  if (!article) {
    return {
      title: 'Guide Not Found | Royal Crown Dachshunds',
    };
  }

  return {
    title: article.titleTag,
    description: article.metaDescription,
    alternates: {
      canonical: `/guides/${article.slug}`,
    },
    openGraph: {
      type: 'article',
      url: `/guides/${article.slug}`,
      title: article.titleTag,
      description: article.metaDescription,
      images: [
        {
          url: '/images/google-featured.jpg',
          alt: article.h1,
        },
      ],
    },
  };
}

export default async function GuideArticlePage({ params }: GuideDetailPageProps) {
  const { slug } = await params;
  const article = GUIDE_ARTICLES.find((a) => a.slug === slug);

  if (!article) {
    notFound();
  }

  const siblingGuides = GUIDE_ARTICLES.filter((g) => g.slug !== article.slug);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: article.h1,
        description: article.metaDescription,
        image: `${siteUrl}/images/google-featured.jpg`,
        author: {
          '@type': 'Organization',
          name: 'Royal Crown Dachshunds USA',
          url: siteUrl,
        },
        publisher: {
          '@type': 'Organization',
          name: 'Royal Crown Dachshunds USA',
          logo: {
            '@type': 'ImageObject',
            url: `${siteUrl}/images/site-icon.jpg`,
          },
        },
        mainEntityOfPage: `${siteUrl}/guides/${article.slug}`,
      },
      {
        '@type': 'FAQPage',
        mainEntity: article.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
          { '@type': 'ListItem', position: 2, name: 'Guides', item: `${siteUrl}/guides` },
          {
            '@type': 'ListItem',
            position: 3,
            name: article.h1,
            item: `${siteUrl}/guides/${article.slug}`,
          },
        ],
      },
    ],
  };

  return (
    <div className="bg-[#FAF8F5]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PageBreadcrumb
        items={[
          { label: 'Care & Breed Guides', href: '/guides' },
          { label: article.category },
        ]}
      />

      <article className="py-12 sm:py-16 border-b border-[#E8DFD3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Main Article Column */}
          <div className="lg:col-span-8 space-y-8">
            <div className="space-y-4 pb-6 border-b border-[#E8DFD3]">
              <Link
                href="/guides"
                className="min-h-[48px] inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#8B4513] hover:text-[#2D1B11]"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>All Care &amp; Breed Guides</span>
              </Link>

              <div className="flex flex-wrap items-center gap-3 text-xs text-[#8B4513] font-semibold">
                <span>{article.category}</span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1 text-[#7A6A5E] font-normal">
                  <Clock className="w-3.5 h-3.5" />
                  {article.readTime}
                </span>
                <span aria-hidden="true">·</span>
                <span className="text-[#7A6A5E] font-normal">Updated {article.updatedDate}</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#2D1B11] text-balance leading-tight">
                {article.h1}
              </h1>
              <p className="text-base sm:text-lg text-[#5A493D] leading-relaxed">
                {article.intro}
              </p>
            </div>

            {/* Article Sections */}
            <div className="space-y-8">
              {article.sections.map((section) => (
                <section key={section.heading} className="space-y-4">
                  <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#2D1B11]">
                    {section.heading}
                  </h2>
                  {section.paragraphs.map((paragraph, idx) => (
                    <p
                      key={idx}
                      className="text-sm sm:text-base text-[#4A3B32] leading-relaxed"
                    >
                      {paragraph}
                    </p>
                  ))}
                  {section.bullets && section.bullets.length > 0 && (
                    <ul className="space-y-2.5 bg-white p-5 rounded-xl border border-[#E8DFD3]">
                      {section.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-[#2D1B11]"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#2D5A27] shrink-0 mt-0.5" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
            </div>

            {/* Matched Visible FAQ Section */}
            <section className="pt-8 border-t border-[#E8DFD3] space-y-5">
              <h2 className="text-2xl font-serif font-bold text-[#2D1B11]">
                Quick Answers &amp; Breeder FAQ
              </h2>
              <div className="space-y-4">
                {article.faqs.map((faq) => (
                  <div
                    key={faq.question}
                    className="bg-white rounded-xl border border-[#E8DFD3] p-5 space-y-2"
                  >
                    <h3 className="font-serif font-bold text-base sm:text-lg text-[#2D1B11]">
                      {faq.question}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#5A493D] leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Transactional Silo CTAs */}
            <section className="p-6 sm:p-8 bg-[#F5EFE6] border border-[#E0D3C1] rounded-2xl space-y-4">
              <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#2D1B11]">
                Ready to Meet Your Future Companion?
              </h2>
              <p className="text-xs sm:text-sm text-[#5A493D]">
                Every Royal Crown puppy includes OFA/Embark parental health clearances, a 10-year hereditary warranty, and safe 50-state delivery.
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                {article.ctaLinks.map((cta, index) => (
                  <Link
                    key={cta.href}
                    href={cta.href}
                    className={`min-h-[48px] px-5 py-3 text-xs sm:text-sm font-semibold rounded-md inline-flex items-center justify-center transition-colors ${
                      index === 0
                        ? 'bg-[#2D1B11] hover:bg-[#4A2E1B] text-white'
                        : 'bg-white hover:bg-[#FAF8F5] text-[#2D1B11] border border-[#D8CEBE]'
                    }`}
                  >
                    {cta.label}
                  </Link>
                ))}
              </div>
            </section>
          </div>

          {/* Right Sidebar: Cross-Silo Links */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="bg-white rounded-xl border border-[#E8DFD3] p-6 space-y-4 lg:sticky lg:top-28">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#8B4513]">
                <BookOpen className="w-4 h-4" />
                <span>More Dachshund Guides</span>
              </div>
              <div className="space-y-2.5">
                {siblingGuides.map((other) => (
                  <Link
                    key={other.slug}
                    href={`/guides/${other.slug}`}
                    className="min-h-[48px] p-3.5 rounded-lg bg-[#FAF8F5] hover:bg-[#F2ECE3] border border-[#E8DFD3] flex items-center justify-between gap-2 text-xs font-semibold text-[#2D1B11] transition-colors"
                  >
                    <span>{other.h1}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#8B4513] shrink-0" />
                  </Link>
                ))}
              </div>

              <div className="pt-4 border-t border-[#E8DFD3] space-y-3">
                <h3 className="font-serif font-bold text-base text-[#2D1B11]">
                  Browse Coat Varieties
                </h3>
                <div className="space-y-2">
                  {COAT_SILO_PAGES.slice(0, 4).map((coat) => (
                    <Link
                      key={coat.slug}
                      href={`/coats/${coat.slug}`}
                      className="min-h-[48px] px-3 py-2 rounded-lg border border-[#E8DFD3] hover:bg-[#FAF8F5] flex items-center justify-between text-xs font-medium text-[#4A3B32] transition-colors"
                    >
                      <span>{coat.h1.replace(' for Sale', '')}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#8B4513] shrink-0" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </aside>
        </div>
      </article>
    </div>
  );
}
