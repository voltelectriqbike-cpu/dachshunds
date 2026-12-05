import { notFound, permanentRedirect } from 'next/navigation';
import { PUPPIES_DATA } from '@/lib/puppyData';

interface ProductAliasPageProps {
  params: Promise<{ id: string }>;
}

export default async function ProductDetailRedirect({ params }: ProductAliasPageProps) {
  const { id } = await params;
  const puppy = PUPPIES_DATA.find((p) => p.id === id || p.slug === id);

  if (!puppy) {
    notFound();
  }

  permanentRedirect(`/puppies/${puppy.slug}`);
}
