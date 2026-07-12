import './globals.css';
import BackgroundFX from './components/BackgroundFX';
import { getPortfolioContent, getSeoSettings } from '../sanity/queries';
import { urlFor } from '../sanity/image';

export const viewport = { themeColor: '#0d2118' };

export async function generateMetadata() {
  const settings = await getSeoSettings();
  if (!settings) return {};
  const canonical = settings.canonicalUrl;
  const image = settings.ogImage ? urlFor(settings.ogImage).width(1200).height(630).fit('crop').url() : undefined;
  return {
    metadataBase: canonical ? new URL(canonical) : undefined,
    title: settings.siteTitle,
    description: settings.metaDescription,
    keywords: settings.keywords,
    alternates: { canonical },
    authors: [{ name: settings.name }],
    robots: 'index, follow, max-image-preview:large',
    openGraph: { type: 'website', url: canonical, siteName: settings.name, title: settings.ogTitle || settings.siteTitle, description: settings.ogDescription || settings.metaDescription, images: image ? [{ url: image, width: 1200, height: 630 }] : [] },
    twitter: { card: 'summary_large_image', title: settings.twitterTitle || settings.siteTitle, description: settings.twitterDescription || settings.metaDescription, images: image ? [image] : [] },
  };
}

export default async function RootLayout({ children }) {
  const content = await getPortfolioContent();
  const settings = content?.settings;
  const person = settings?.personSchema;
  const sameAs = [
    ...(content?.socialLinks || []).map((link) => link.href),
    ...(content?.publications || []).map((publication) => publication.link),
  ].filter((href) => href?.startsWith('http'));
  const personSchema = settings ? {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: settings.name,
    alternateName: person?.alternateName,
    url: settings.canonicalUrl,
    image: settings.ogImage ? urlFor(settings.ogImage).width(1200).height(630).fit('crop').url() : undefined,
    jobTitle: person?.jobTitle,
    worksFor: person?.worksFor ? { '@type': 'Organization', name: person.worksFor } : undefined,
    alumniOf: person?.alumniOf ? { '@type': 'CollegeOrUniversity', name: person.alumniOf } : undefined,
    knowsAbout: person?.knowsAbout,
    sameAs,
  } : null;
  return <html lang="en"><head>
    <link rel="icon" type="image/svg+xml" href="/favicon.svg?v=2" />
    <link rel="manifest" href="/site.webmanifest?v=2" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
    <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=IBM+Plex+Mono:ital,wght@0,300;0,400;0,500;1,300;1,400&display=swap" rel="stylesheet" />
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css" integrity="sha512-DTOQO9RWCH3ppGqcWaEA1BIZOC6xxalwEsw9c2QQeAIftl+Vegovlnee1c9QX4TctnWMn13TZye+giMm8e2LwA==" crossOrigin="anonymous" referrerPolicy="no-referrer" />
  </head><body><BackgroundFX />{personSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }} />}{children}</body></html>;
}
