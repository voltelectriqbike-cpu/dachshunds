import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PUPPIES_DATA } from '@/lib/puppyData';
import PuppyDetailView from '@/components/PuppyDetailView';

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
  const puppy = PUPPIES_DATA.find((p) => p.slug === slug);

  if (!puppy) {
    return {
      title: 'Puppy Not Found | Royal Crown Dachshunds',
    };
  }

  return {
    title: `${puppy.name} (${puppy.coatType} ${puppy.colorPattern}) | Royal Crown Dachshunds`,
    description: `${puppy.name} is an AKC-registered ${puppy.size} ${puppy.coatType} ${puppy.colorPattern} Dachshund puppy. ${puppy.personality}`,
  };
}

export default async function PuppyDetailPage({ params }: PuppyPageProps) {
  const { slug } = await params;
  const puppy = PUPPIES_DATA.find((p) => p.slug === slug);

  if (!puppy) {
    notFound();
  }

  return <PuppyDetailView puppy={puppy} />;
}
