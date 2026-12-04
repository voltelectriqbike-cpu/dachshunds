import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Royal Crown Dachshunds',
    short_name: 'Royal Crown',
    description:
      'Premier USDA-licensed & AKC Bred with H.E.A.R.T. Dachshund breeder in the USA. Champion-line miniature & standard Dachshund puppies with 10-year health guarantees.',
    start_url: '/',
    display: 'standalone',
    background_color: '#FAF8F5',
    theme_color: '#2D1B11',
    icons: [
      {
        src: '/images/site-icon.jpg',
        sizes: '512x512',
        type: 'image/jpeg',
      },
      {
        src: '/icon.jpg',
        sizes: '512x512',
        type: 'image/jpeg',
      },
    ],
  };
}
