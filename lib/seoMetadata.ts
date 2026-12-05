import type { Metadata } from 'next';

export const SITE_URL =
  process.env.APP_URL || 'https://royalcrowndachshunds.com';
export const BRAND_NAME = 'Royal Crown Dachshunds';

export interface PageSeoInput {
  title: string;
  description: string;
  canonicalPath: string;
  image?: string;
  imageAlt?: string;
  type?: 'website' | 'article';
  keywords?: string[];
}

export function clampSeoText(text: string, maxLength: number): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLength) return clean;
  const sliced = clean.slice(0, maxLength - 1);
  const lastSpace = sliced.lastIndexOf(' ');
  return (lastSpace > Math.floor(maxLength * 0.65)
    ? sliced.slice(0, lastSpace)
    : sliced
  ).trim();
}

export function buildPageMetadata({
  title,
  description,
  canonicalPath,
  image = '/images/google-featured.jpg',
  imageAlt = 'AKC Miniature & Standard Dachshund Puppies for Sale at Royal Crown Dachshunds',
  type = 'website',
  keywords,
}: PageSeoInput): Metadata {
  const safeTitle = clampSeoText(title, 60);
  const safeDescription = clampSeoText(description, 160);
  const normalizedPath = canonicalPath.startsWith('/')
    ? canonicalPath
    : `/${canonicalPath}`;

  return {
    title: safeTitle,
    description: safeDescription,
    ...(keywords && keywords.length > 0 ? { keywords } : {}),
    alternates: {
      canonical: normalizedPath,
    },
    openGraph: {
      type,
      url: normalizedPath,
      siteName: BRAND_NAME,
      title: safeTitle,
      description: safeDescription,
      images: [
        {
          url: image,
          width: 1200,
          height: 675,
          alt: imageAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: safeTitle,
      description: safeDescription,
      images: [image],
    },
  };
}
