import { getSeoSettings } from '../sanity/queries';

export default async function sitemap() {
  const settings = await getSeoSettings();
  const url = settings?.canonicalUrl || process.env.NEXT_PUBLIC_SITE_URL || 'https://silaparasetti-lohith-portfolio.vercel.app';
  return [{ url, lastModified: settings?._updatedAt ? new Date(settings._updatedAt) : new Date(), changeFrequency: 'weekly', priority: 1 }];
}
