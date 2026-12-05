import type { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';
import { PUPPIES_DATA } from '@/lib/puppyData';
import PuppyDetailView from '@/components/PuppyDetailView';

interface PuppyPageProps {
  params: Promise<{ slug: string }>;
}

const siteUrl = process.env.APP_URL || 'https://royalcrowndachshunds.com';

export async function generateStaticParams() {
  return PUPPIES_DATA.map((puppy) => ({
    slug: puppy.slug,
  }));
}

export async function generateMetadata({ params }: PuppyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const puppy = PUPPIES_DATA.find((p) => p.slug === slug || p.id === slug);

  if (!puppy) {
    return {
      title: 'Puppy Not Found | Royal Crown Dachshunds',
    };
  }

  const metaTitle = `${puppy.name} | ${puppy.size} ${puppy.coatType} Dachshund Puppy`;
  const metaDesc = `${puppy.name} is an AKC ${puppy.size} ${puppy.coatType} ${puppy.colorPattern} Dachshund puppy for sale ($${puppy.price.toLocaleString()}). IVDD & PRA cleared with 50-state delivery.`;

  return {
    title: metaTitle,
    description: metaDesc,
    alternates: {
      canonical: `/puppies/${puppy.slug}`,
    },
    openGraph: {
      url: `/puppies/${puppy.slug}`,
      title: metaTitle,
      description: metaDesc,
      images: [{ url: puppy.image, alt: `${puppy.name} Dachshund Puppy` }],
    },
  };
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

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Product',
        name: `${puppy.name} — ${puppy.size} ${puppy.coatType} ${puppy.colorPattern} Dachshund Puppy`,
        category: 'Pets > Dogs > Dachshund',
        image: `${siteUrl}${puppy.image}`,
        description: puppy.personality,
        sku: puppy.id,
        mpn: puppy.microchip,
        brand: {
          '@type': 'Brand',
          name: 'Royal Crown Dachshunds',
        },
        additionalProperty: [
          {
            '@type': 'PropertyValue',
            name: 'AKC Registration',
            value: puppy.akcRegistered ? 'Official Certified Litter' : 'Pending',
          },
          {
            '@type': 'PropertyValue',
            name: 'Coat Type',
            value: puppy.coatType,
          },
          {
            '@type': 'PropertyValue',
            name: 'Color & Pattern',
            value: puppy.colorPattern,
          },
          {
            '@type': 'PropertyValue',
            name: 'Size Class',
            value: puppy.size,
          },
          {
            '@type': 'PropertyValue',
            name: 'Estimated Adult Weight',
            value: puppy.estimatedWeight,
          },
          {
            '@type': 'PropertyValue',
            name: 'IVDD / CDDY Screening',
            value: puppy.healthClearances.cddyIvdd,
          },
          {
            '@type': 'PropertyValue',
            name: 'PRA-cord1 Status',
            value: puppy.healthClearances.praCord1,
          },
          {
            '@type': 'PropertyValue',
            name: 'Microchip ID',
            value: puppy.microchip,
          },
        ],
        offers: {
          '@type': 'Offer',
          url: `${siteUrl}/puppies/${puppy.slug}`,
          priceCurrency: 'USD',
          price: puppy.price,
          availability:
            puppy.status === 'Available'
              ? 'https://schema.org/InStock'
              : 'https://schema.org/OutOfStock',
          seller: {
            '@type': 'Organization',
            name: 'Royal Crown Dachshunds USA',
            url: siteUrl,
          },
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Available Puppies',
            item: `${siteUrl}/puppies`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: puppy.name,
            item: `${siteUrl}/puppies/${puppy.slug}`,
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PuppyDetailView puppy={puppy} />
    </>
  );
}
