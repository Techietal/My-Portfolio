import { defineQuery } from 'next-sanity';
import { client } from './client';
import { isSanityConfigured } from './env';

const isDevelopment = process.env.NODE_ENV === 'development';
const contentClient = isDevelopment ? client.withConfig({ useCdn: false }) : client;
const contentFetchOptions = isDevelopment
  ? { cache: 'no-store' }
  : { next: { revalidate: 3600, tags: ['portfolio'] } };

export const PORTFOLIO_QUERY = defineQuery(/* groq */ `
{
  "settings": *[_id == "siteSettings"][0]{
    _id, name, logoText, logoAccent, rolePrefix, useRoleArticle, heroRoles, heroEyebrow, heroTagline,
    heroDescription, heroBadges, primaryCta, secondaryCta, portrait, portraitAlt,
    sectionTitles, navLinks, uiLabels, publicationReadMoreLabel, publicationReadMoreIconClass,
    siteTitle, metaDescription, keywords, ogTitle, ogDescription, ogImage, twitterTitle,
    twitterDescription, canonicalUrl, personSchema, _updatedAt
  },
  "about": *[_id == "aboutSection"][0]{_id, title, body},
  "contact": *[_id == "contactSection"][0]{_id, headline, subtitle, cta},
  "footer": *[_id == "footer"][0]{_id, copyrightTemplate},
  "socialLinks": *[_type == "socialLink"] | order(orderRank asc, order asc){_id, label, iconClass, href, value, showInHero, showInFooter, showInContact, order},
  "stats": *[_type == "stat"] | order(orderRank asc, order asc){_id, value, label, order},
  "experiences": *[_type == "experience"] | order(orderRank asc, order asc){_id, role, company, period, bullets, tags, order},
  "projects": *[_type == "project"] | order(orderRank asc, order asc){_id, title, icon, description, highlights, tags, order},
  "publications": *[_type == "publication"] | order(orderRank asc, order asc){_id, title, venue, year, badge, badgeClass, link, order},
  "skillGroups": *[_type == "skillGroup"] | order(orderRank asc, order asc){_id, category, icon, items, order},
  "achievements": *[_type == "achievement"] | order(orderRank asc, order asc){_id, title, subtitle, icon, color, order}
}`);

export const SETTINGS_SEO_QUERY = defineQuery(/* groq */ `
*[_id == "siteSettings"][0]{siteTitle, metaDescription, keywords, ogTitle, ogDescription, ogImage, twitterTitle, twitterDescription, canonicalUrl, name, personSchema, _updatedAt}
`);

export async function getPortfolioContent() {
  if (!isSanityConfigured) return null;
  return contentClient.fetch(PORTFOLIO_QUERY, {}, contentFetchOptions);
}

export async function getSeoSettings() {
  if (!isSanityConfigured) return null;
  return contentClient.fetch(SETTINGS_SEO_QUERY, {}, contentFetchOptions);
}
