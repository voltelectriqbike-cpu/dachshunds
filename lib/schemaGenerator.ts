import type { Puppy } from '@/lib/puppyData';
import { SITE_URL } from '@/lib/seoMetadata';

export interface BreadcrumbNode {
  name: string;
  path?: string;
}

export interface FaqNode {
  question: string;
  answer: string;
}

export function generateBreadcrumbSchema(items: BreadcrumbNode[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      ...(item.path
        ? {
            item: item.path.startsWith('http')
              ? item.path
              : `${SITE_URL}${item.path === '/' ? '' : item.path}`,
          }
        : {}),
    })),
  };
}

export function generateFaqSchema(faqs: FaqNode[]) {
  return {
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function generateProductOfferSchema(
  puppy: Puppy,
  reviewCount = 48
) {
  return {
    '@type': 'Product',
    name: `${puppy.name} — ${puppy.size} ${puppy.coatType} ${puppy.colorPattern} Dachshund Puppy`,
    category: 'Pets > Dogs > Dachshund',
    image: puppy.galleryImages?.length
      ? puppy.galleryImages.map((img) => `${SITE_URL}${img}`)
      : [`${SITE_URL}${puppy.image}`],
    description: `${puppy.personality} AKC registered, IVDD/CDDY & PRA-cord1 health screened with a 10-year genetic guarantee.`,
    sku: puppy.id,
    mpn: puppy.microchip,
    brand: {
      '@type': 'Brand',
      name: 'Royal Crown Dachshunds',
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '5.0',
      bestRating: '5',
      worstRating: '1',
      ratingCount: reviewCount,
      reviewCount,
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
      url: `${SITE_URL}/puppies/${puppy.slug}`,
      priceCurrency: 'USD',
      price: puppy.price,
      itemCondition: 'https://schema.org/NewCondition',
      availability:
        puppy.status === 'Available'
          ? 'https://schema.org/InStock'
          : 'https://schema.org/OutOfStock',
      seller: {
        '@type': 'Organization',
        name: 'Royal Crown Dachshunds USA',
        url: SITE_URL,
      },
      shippingDetails: {
        '@type': 'OfferShippingDetails',
        shippingDestination: {
          '@type': 'DefinedRegion',
          addressCountry: 'US',
        },
        deliveryTime: {
          '@type': 'ShippingDeliveryTime',
          handlingTime: {
            '@type': 'QuantitativeValue',
            minValue: 1,
            maxValue: 5,
            unitCode: 'DAY',
          },
          transitTime: {
            '@type': 'QuantitativeValue',
            minValue: 1,
            maxValue: 2,
            unitCode: 'DAY',
          },
        },
      },
    },
  };
}

export function generateCollectionSchema({
  name,
  description,
  path,
  puppies,
}: {
  name: string;
  description: string;
  path: string;
  puppies: Puppy[];
}) {
  return {
    '@type': 'CollectionPage',
    name,
    description,
    url: `${SITE_URL}${path}`,
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: puppies.length,
      itemListElement: puppies.map((puppy, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        url: `${SITE_URL}/puppies/${puppy.slug}`,
        name: `${puppy.name} — ${puppy.size} ${puppy.coatType} ${puppy.colorPattern} Dachshund`,
      })),
    },
  };
}

export function generateArticleSchema({
  headline,
  description,
  path,
  image = '/images/google-featured.jpg',
}: {
  headline: string;
  description: string;
  path: string;
  image?: string;
}) {
  return {
    '@type': 'Article',
    headline,
    description,
    image: `${SITE_URL}${image}`,
    author: {
      '@type': 'Organization',
      name: 'Royal Crown Dachshunds USA',
      url: SITE_URL,
    },
    publisher: {
      '@type': 'Organization',
      name: 'Royal Crown Dachshunds USA',
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/images/site-icon.jpg`,
      },
    },
    mainEntityOfPage: `${SITE_URL}${path}`,
  };
}

export function wrapSchemaGraph(nodes: Record<string, unknown>[]) {
  return {
    '@context': 'https://schema.org',
    '@graph': nodes,
  };
}
