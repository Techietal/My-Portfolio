import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createClient } from '@sanity/client';
import { LexoRank } from 'lexorank';
import { defaultContent } from '../src/data/defaultContent.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production';
const token = process.env.SANITY_API_WRITE_TOKEN;
const apiVersion = process.env.SANITY_API_VERSION || '2024-10-01';

if (!projectId || !token) {
  throw new Error('Set NEXT_PUBLIC_SANITY_PROJECT_ID and SANITY_API_WRITE_TOKEN before importing.');
}

const client = createClient({ projectId, dataset, apiVersion, token, useCdn: false });
const key = () => crypto.randomUUID().replaceAll('-', '').slice(0, 12);
const keyedBlocks = (blocks) => blocks.map((block) => ({
  ...block,
  _key: block._key || key(),
  children: block.children?.map((child) => ({ ...child, _key: child._key || key() })),
}));
const keyedObjects = (items) => items.map((item) => ({ ...item, _key: item._key || key() }));
const withOrderRanks = (items) => {
  let rank = LexoRank.min();
  return items.map((item) => {
    rank = rank.genNext().genNext();
    return { ...item, orderRank: rank.toString() };
  });
};
const readMeta = (html, attribute, value) => html.match(new RegExp(`<meta[^>]+${attribute}=["']${value}["'][^>]+content=["']([^"']+)["']`, 'i'))?.[1];
const readCanonical = (html) => html.match(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']+)["']/i)?.[1];

const indexHtml = await readFile(path.join(root, 'index.html'), 'utf8');
const personJson = JSON.parse(indexHtml.match(/<script type="application\/ld\+json">\s*([\s\S]*?)\s*<\/script>/i)?.[1] || '{}');
const portrait = await client.assets.upload('image', await readFile(path.join(root, 'src/assets/Passport.png')), { filename: 'Passport.png' });
const ogImage = await client.assets.upload('image', await readFile(path.join(root, 'public/og-image.png')), { filename: 'og-image.png' });
const settings = defaultContent.settings;

const sectionTitles = {
  about: { title: settings.sectionTitles.about, number: '01', note: '// Background', href: '#about', showInNav: true },
  experience: { title: settings.sectionTitles.experience, number: '02', note: '// Work', href: '#experience', showInNav: true },
  projects: { title: settings.sectionTitles.projects, number: '03', note: '// Build', href: '#projects', showInNav: true },
  publications: { title: settings.sectionTitles.publications, number: '04', note: '// Research', href: '#publications', showInNav: false },
  skills: { title: settings.sectionTitles.skills, number: '05', note: '// Stack', href: '#skills', showInNav: true },
  achievements: { title: settings.sectionTitles.achievements, number: '06', note: '// Record', href: '#achievements', showInNav: false },
  contact: { title: settings.sectionTitles.contact, number: '07', note: '// Connect', href: '#contact', showInNav: true },
};

await client.createOrReplace({
  _id: 'siteSettings', _type: 'siteSettings',
  name: settings.hero.eyebrow,
  logoText: settings.logo.text, logoAccent: settings.logo.accent,
  rolePrefix: settings.hero.rolePrefix, heroEyebrow: settings.hero.eyebrow, useRoleArticle: settings.hero.useRoleArticle,
  heroRoles: settings.hero.roles, heroTagline: settings.hero.tagline, heroDescription: settings.hero.description,
  heroBadges: settings.hero.badges, primaryCta: settings.hero.primaryCta, secondaryCta: settings.hero.secondaryCta,
  portrait: { _type: 'image', asset: { _type: 'reference', _ref: portrait._id } }, portraitAlt: settings.hero.eyebrow,
  navLinks: keyedObjects(settings.navLinks), sectionTitles,
  uiLabels: { navToggle: 'Toggle navigation menu', socialLinks: 'Social links', heroHighlights: 'Highlights' },
  publicationReadMoreLabel: settings.publicationCard.readMoreLabel, publicationReadMoreIconClass: settings.publicationCard.readMoreIconClass,
  siteTitle: settings.siteTitle, metaDescription: settings.metaDescription, keywords: readMeta(indexHtml, 'name', 'keywords'), ogTitle: settings.ogTitle, ogDescription: settings.ogDescription,
  ogImage: { _type: 'image', asset: { _type: 'reference', _ref: ogImage._id } }, twitterTitle: settings.twitterTitle, twitterDescription: settings.twitterDescription,
  canonicalUrl: readCanonical(indexHtml),
  personSchema: { alternateName: personJson.alternateName, jobTitle: personJson.jobTitle, worksFor: personJson.worksFor?.name, alumniOf: personJson.alumniOf?.name, knowsAbout: personJson.knowsAbout || [] },
});

await client.createOrReplace({ _id: 'aboutSection', _type: 'aboutSection', title: settings.sectionTitles.about, body: keyedBlocks(settings.about.body) });
await client.createOrReplace({ _id: 'contactSection', _type: 'contactSection', headline: settings.contact.headline, subtitle: settings.contact.subtitle, cta: settings.contact.cta });
await client.createOrReplace({ _id: 'footer', _type: 'footer', copyrightTemplate: settings.footer.copyrightTemplate });

const socialByHref = new Map(settings.socialLinks.map((link) => [link.href, link]));
await Promise.all(withOrderRanks(settings.contact.items).map((item, order) => {
  const social = socialByHref.get(item.href);
  return client.create({ _type: 'socialLink', label: item.label, iconClass: item.iconClass, href: item.href, value: item.value, showInHero: social?.showInHero || false, showInFooter: social?.showInFooter || false, showInContact: true, order, orderRank: item.orderRank });
}));

const createAll = (type, items) => Promise.all(withOrderRanks(items).map((item, order) => client.create({ _type: type, ...item, order })));
await Promise.all([
  createAll('stat', defaultContent.stats),
  createAll('experience', defaultContent.experiences),
  createAll('project', defaultContent.projects),
  createAll('publication', defaultContent.publications),
  createAll('skillGroup', defaultContent.skillGroups),
  createAll('achievement', defaultContent.achievements),
]);

console.log(`Imported portfolio content and images to ${projectId}/${dataset}.`);
