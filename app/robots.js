import { getSeoSettings } from '../sanity/queries';

export default async function robots() {
  const settings = await getSeoSettings();
  const baseUrl = settings?.canonicalUrl || process.env.NEXT_PUBLIC_SITE_URL || 'https://silaparasetti-lohith-portfolio.vercel.app';
  return { rules: { userAgent: '*', allow: '/', }, sitemap: `${baseUrl.replace(/\/$/, '')}/sitemap.xml` };
}
