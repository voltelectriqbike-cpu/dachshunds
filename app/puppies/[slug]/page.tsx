import type { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';
import { PUPPIES_DATA } from '@/lib/puppyData';
import { buildPageMetadata } from '@/lib/seoMetadata';
import {
  generateBreadcrumbSchema,
  generateProductOfferSchema,
  wrapSchemaGraph,
} from '@/lib/schemaGenerator';
import JsonLd from '@/components/JsonLd';
import PuppyDetailView from '@/components/PuppyDetailView';

export const revalidate = 3600;

interface PuppyPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PUPPIES_DATA.map((puppy) => ({
    slug: puppy.slug,
  }));
}

export async function generateMetadata({ params }: PuppyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const puppy = PUPPIES_DATA.find((p) => p.slug === slug || p.id === slug);

  if (!puppy) {
    return buildPageMetadata({
      title: 'Puppy Not Found | Royal Crown Dachshunds',
      description: 'Browse our currently available AKC Dachshund puppies for sale across all 50 US states.',
      canonicalPath: '/puppies',
    });
  }

  return buildPageMetadata({
    title: `Buy ${puppy.name} | ${puppy.size} ${puppy.coatType} Dachshund Puppy`,
    description: `Reserve ${puppy.name}, an AKC ${puppy.size} ${puppy.coatType} ${puppy.colorPattern} Dachshund puppy for sale ($${puppy.price.toLocaleString()}). 10-year warranty & 50-state delivery.`,
    canonicalPath: `/puppies/${puppy.slug}`,
    image: puppy.image,
    imageAlt: `${puppy.name} — ${puppy.size} ${puppy.coatType} ${puppy.colorPattern} Dachshund puppy`,
  });
}

export default async function PuppyDetailPage({ params }: PuppyPageProps) {
  const { slug } = await params;
  const puppyById = PUPPIES_DATA.find((p) => p.id === slug);

  if (puppyById && puppyById.slug !== slug) {
    permanentRedirect(`/puppies/${puppyById.slug}`);
  }

  const puppy = PUPPIES_DATA.find((p) => p.slug === slug);

  if (!puppy) {
    notFound();
  }

  const jsonLd = wrapSchemaGraph([
    generateProductOfferSchema(puppy),
    generateBreadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Dachshund Puppies for Sale', path: '/puppies' },
      { name: puppy.name, path: `/puppies/${puppy.slug}` },
    ]),
  ]);

  return (
    <>
      <JsonLd data={jsonLd} />
      <PuppyDetailView puppy={puppy} />
    </>
  );
}
