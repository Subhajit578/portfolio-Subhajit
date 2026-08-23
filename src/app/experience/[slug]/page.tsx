import ExperienceDetails from '@/components/experience/ExperienceDetails';
import { getExperienceBySlug, getAllExperience } from '@/lib/experience';
import { notFound } from 'next/navigation';
import { site } from '@/lib/site';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const item = getExperienceBySlug(slug);
  if (!item) {
    return { title: 'Experience Not Found' };
  }
  const description = item.summary ?? `${item.role} at ${item.org}. ${item.subtitle}.`;
  return {
    title: `${item.role} at ${item.org}`,
    description,
    openGraph: {
      title: `${item.role} at ${item.org} - ${site.name}`,
      description,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: `${item.role} at ${item.org} - ${site.name}`,
      description,
    },
  };
}

export async function generateStaticParams() {
  return getAllExperience().map((item) => ({ slug: item.slug }));
}

export default async function ExperiencePage({ params }: PageProps) {
  const { slug } = await params;
  const item = getExperienceBySlug(slug);
  if (!item) notFound();
  return <ExperienceDetails key={item.slug} item={item} />;
}
