const supabaseUrl = import.meta.env.VITE_SUPABASE_URL?.replace(/\/$/, '');
const supabasePublicKey =
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY || import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabaseConfigured = Boolean(supabaseUrl && supabasePublicKey);

const contentTable = import.meta.env.VITE_SUPABASE_CONTENT_TABLE || 'portfolio_content';
const contentId = import.meta.env.VITE_SUPABASE_CONTENT_ID || 'main';
const contentMode = import.meta.env.VITE_SUPABASE_CONTENT_MODE || 'auto';

const headers = {
  apikey: supabasePublicKey,
  Accept: 'application/json',
};

const fetchRows = async (table, params = {}) => {
  const query = new URLSearchParams(params);
  const response = await fetch(`${supabaseUrl}/rest/v1/${table}?${query}`, { headers });

  if (!response.ok) {
    throw new Error(`Supabase ${table} fetch failed with ${response.status}`);
  }

  return response.json();
};

const byOrder = (left, right) => (left.sort_order ?? 0) - (right.sort_order ?? 0);

const toLink = (link) => ({
  label: link.label,
  iconClass: link.icon_class,
  href: link.href,
  value: link.value,
  showInHero: link.show_hero,
  showInFooter: link.show_footer,
});

const fetchJsonContent = async () => {
  const rows = await fetchRows(contentTable, {
    id: `eq.${contentId}`,
    select: 'content',
  });
  const content = rows?.[0]?.content;

  if (!content) {
    throw new Error(`No Supabase content row found for id "${contentId}"`);
  }

  return content;
};

const fetchNormalizedContent = async () => {
  const [
    profileRows,
    sections,
    links,
    projects,
    experiences,
    skillGroups,
    achievements,
    publications,
    stats,
  ] = await Promise.all([
    fetchRows('portfolio_profile', { id: `eq.${contentId}`, select: '*' }),
    fetchRows('portfolio_sections', { select: '*' }),
    fetchRows('portfolio_links', { select: '*' }),
    fetchRows('portfolio_projects', { select: '*' }),
    fetchRows('portfolio_experiences', { select: '*' }),
    fetchRows('portfolio_skill_groups', { select: '*' }),
    fetchRows('portfolio_achievements', { select: '*' }),
    fetchRows('portfolio_publications', { select: '*' }),
    fetchRows('portfolio_stats', { select: '*' }),
  ]);

  const profile = profileRows?.[0];

  if (!profile) {
    throw new Error(`No Supabase profile row found for id "${contentId}"`);
  }

  const orderedSections = [...sections].sort(byOrder);
  const orderedLinks = [...links].sort(byOrder);
  const sectionTitles = Object.fromEntries(
    orderedSections.map((section) => [section.id, section.title]),
  );

  return {
    settings: {
      siteTitle: profile.site_title,
      metaDescription: profile.meta_description,
      ogTitle: profile.og_title,
      ogDescription: profile.og_description,
      twitterTitle: profile.twitter_title,
      twitterDescription: profile.twitter_description,
      logo: {
        text: profile.logo_text,
        accent: profile.logo_accent,
      },
      navLinks: orderedSections
        .filter((section) => section.show_nav)
        .map((section) => ({ label: section.title, href: section.href })),
      socialLinks: orderedLinks
        .filter((link) => link.show_hero || link.show_footer)
        .map(toLink),
      sectionTitles,
      hero: {
        eyebrow: profile.name,
        rolePrefix: profile.role_prefix,
        useRoleArticle: profile.use_role_article,
        roles: profile.hero_roles,
        description: profile.hero_description,
        primaryCta: {
          label: profile.primary_cta_label,
          href: profile.primary_cta_href,
        },
        secondaryCta: {
          label: profile.secondary_cta_label,
          href: profile.secondary_cta_href,
        },
      },
      about: {
        body: profile.about_body,
      },
      publicationCard: {
        readMoreLabel: profile.publication_read_more_label,
        readMoreIconClass: profile.publication_read_more_icon_class,
      },
      contact: {
        headline: profile.contact_headline,
        subtitle: profile.contact_subtitle,
        items: orderedLinks
          .filter((link) => link.show_contact)
          .map((link) => ({
            iconClass: link.icon_class,
            label: link.label,
            value: link.value || link.label,
            href: link.href,
          })),
        cta: {
          label: profile.contact_cta_label,
          href: profile.contact_cta_href,
          iconClass: profile.contact_cta_icon_class,
        },
      },
      footer: {
        copyrightTemplate: profile.footer_copyright_template,
      },
    },
    projects: projects.sort(byOrder).map((project) => ({
      title: project.title,
      icon: project.icon,
      description: project.description,
      highlights: project.highlights,
      tags: project.tags,
    })),
    experiences: experiences.sort(byOrder).map((experience) => ({
      company: experience.company,
      role: experience.role,
      period: experience.period,
      bullets: experience.bullets,
      tags: experience.tags,
    })),
    skillGroups: skillGroups.sort(byOrder).map((group) => ({
      category: group.category,
      icon: group.icon,
      items: group.items,
    })),
    achievements: achievements.sort(byOrder).map((achievement) => ({
      title: achievement.title,
      subtitle: achievement.subtitle,
      icon: achievement.icon,
      color: achievement.color,
    })),
    publications: publications.sort(byOrder).map((publication) => ({
      title: publication.title,
      venue: publication.venue,
      year: publication.year,
      badge: publication.badge,
      badgeClass: publication.badge_class,
      link: publication.link,
    })),
    stats: stats.sort(byOrder).map((stat) => ({
      value: stat.value,
      label: stat.label,
    })),
  };
};

export async function fetchSupabaseContent() {
  if (!supabaseConfigured) {
    throw new Error('Supabase content source is not configured');
  }

  if (contentMode === 'normalized') {
    return fetchNormalizedContent();
  }

  if (contentMode === 'json') {
    return fetchJsonContent();
  }

  try {
    return await fetchNormalizedContent();
  } catch (normalizedError) {
    console.warn('Normalized Supabase content fetch failed, trying JSON fallback:', normalizedError);
    return fetchJsonContent();
  }
}
