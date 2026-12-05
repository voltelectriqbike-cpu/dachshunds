import type { MetadataRoute } from 'next';

const siteUrl = process.env.APP_URL || 'https://royalcrowndachshunds.com';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: ['/', '/_next/static/'],
        disallow: [
          '/api/',
          '/*?*sort=',
          '/*?*q=',
          '/*?*coat=',
          '/*?*color=',
          '/*?*gender=',
          '/*?*size=',
          '/products?*',
        ],
      },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
