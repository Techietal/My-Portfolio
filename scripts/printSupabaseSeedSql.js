import {defaultContent} from '../src/data/defaultContent.js';

const sqlText = (value) => {
  if (value === null || value === undefined) return 'null';
  return `'${String(value).replace(/'/g, "''")}'`;
};

const sqlBool = (value) => (value ? 'true' : 'false');
const sqlNumber = (value) => (Number.isFinite(value) ? String(value) : 'null');

const sqlTextArray = (values = []) => {
  if (!Array.isArray(values) || values.length === 0) return 'array[]::text[]';
  return `array[${values.map(sqlText).join(', ')}]::text[]`;
};

const sqlJsonb = (value) =>
  `$portfolio_json$${JSON.stringify(value, null, 2)}$portfolio_json$::jsonb`;

const upsert = (table, columns, rows) => {
  const values = rows
    .map((row) => `(${columns.map((column) => row[column]).join(', ')})`)
    .join(',\n');
  const assignments = columns
    .filter((column) => column !== 'id')
    .map((column) => `${column} = excluded.${column}`)
    .concat('updated_at = now()')
    .join(',\n    ');

  return `insert into public.${table} (${columns.join(', ')})
values
${values}
on conflict (id) do update
set ${assignments};`;
};

const settings = defaultContent.settings;
const sectionRows = [
  ['about', settings.sectionTitles.about, '#about', true],
  ['experience', settings.sectionTitles.experience, '#experience', true],
  ['projects', settings.sectionTitles.projects, '#projects', true],
  ['publications', settings.sectionTitles.publications, '#publications', false],
  ['skills', settings.sectionTitles.skills, '#skills', true],
  ['achievements', settings.sectionTitles.achievements, '#achievements', false],
  ['contact', settings.sectionTitles.contact, '#contact', true],
];

const contactLinks = new Set((settings.contact.items || []).map((item) => item.href));
const linkByHref = new Map();

for (const link of settings.socialLinks || []) {
  linkByHref.set(link.href, {
    id: link.label.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    label: link.label,
    icon_class: link.iconClass,
    href: link.href,
    value: link.label === 'Email' ? link.href.replace(/^mailto:/, '') : link.label,
    show_hero: link.showInHero !== false,
    show_footer: link.showInFooter !== false,
    show_contact: contactLinks.has(link.href),
  });
}

for (const item of settings.contact.items || []) {
  const existing = linkByHref.get(item.href);
  linkByHref.set(item.href, {
    id: item.label.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    label: item.label,
    icon_class: item.iconClass,
    href: item.href,
    value: item.value,
    show_hero: existing?.show_hero || false,
    show_footer: existing?.show_footer || false,
    show_contact: true,
  });
}

console.log(`create table if not exists public.portfolio_profile (
  id text primary key,
  name text not null,
  logo_text text,
  logo_accent text,
  role_prefix text,
  use_role_article boolean not null default true,
  hero_roles text[] not null default array[]::text[],
  hero_description text,
  primary_cta_label text,
  primary_cta_href text,
  secondary_cta_label text,
  secondary_cta_href text,
  site_title text,
  meta_description text,
  og_title text,
  og_description text,
  twitter_title text,
  twitter_description text,
  about_body jsonb not null default '[]'::jsonb,
  publication_read_more_label text,
  publication_read_more_icon_class text,
  contact_headline text,
  contact_subtitle text,
  contact_cta_label text,
  contact_cta_href text,
  contact_cta_icon_class text,
  footer_copyright_template text,
  updated_at timestamptz not null default now()
);

create table if not exists public.portfolio_sections (
  id text primary key,
  title text not null,
  href text not null,
  show_nav boolean not null default true,
  sort_order integer not null default 0,
  updated_at timestamptz not null default now()
);

create table if not exists public.portfolio_links (
  id text primary key,
  label text not null,
  icon_class text,
  href text not null,
  value text,
  show_hero boolean not null default false,
  show_footer boolean not null default false,
  show_contact boolean not null default false,
  sort_order integer not null default 0,
  updated_at timestamptz not null default now()
);

create table if not exists public.portfolio_projects (
  id text primary key,
  title text not null,
  icon text,
  description text,
  highlights text[] not null default array[]::text[],
  tags text[] not null default array[]::text[],
  sort_order integer not null default 0,
  updated_at timestamptz not null default now()
);

create table if not exists public.portfolio_experiences (
  id text primary key,
  company text not null,
  role text not null,
  period text,
  bullets text[] not null default array[]::text[],
  tags text[] not null default array[]::text[],
  sort_order integer not null default 0,
  updated_at timestamptz not null default now()
);

create table if not exists public.portfolio_skill_groups (
  id text primary key,
  category text not null,
  icon text,
  items text[] not null default array[]::text[],
  sort_order integer not null default 0,
  updated_at timestamptz not null default now()
);

create table if not exists public.portfolio_achievements (
  id text primary key,
  title text not null,
  subtitle text,
  icon text,
  color text,
  sort_order integer not null default 0,
  updated_at timestamptz not null default now()
);

create table if not exists public.portfolio_publications (
  id text primary key,
  title text not null,
  venue text,
  year text,
  badge text,
  badge_class text,
  link text,
  sort_order integer not null default 0,
  updated_at timestamptz not null default now()
);

create table if not exists public.portfolio_stats (
  id text primary key,
  value text not null,
  label text not null,
  sort_order integer not null default 0,
  updated_at timestamptz not null default now()
);

alter table public.portfolio_profile enable row level security;
alter table public.portfolio_sections enable row level security;
alter table public.portfolio_links enable row level security;
alter table public.portfolio_projects enable row level security;
alter table public.portfolio_experiences enable row level security;
alter table public.portfolio_skill_groups enable row level security;
alter table public.portfolio_achievements enable row level security;
alter table public.portfolio_publications enable row level security;
alter table public.portfolio_stats enable row level security;

drop policy if exists "portfolio_profile_public_read" on public.portfolio_profile;
drop policy if exists "portfolio_sections_public_read" on public.portfolio_sections;
drop policy if exists "portfolio_links_public_read" on public.portfolio_links;
drop policy if exists "portfolio_projects_public_read" on public.portfolio_projects;
drop policy if exists "portfolio_experiences_public_read" on public.portfolio_experiences;
drop policy if exists "portfolio_skill_groups_public_read" on public.portfolio_skill_groups;
drop policy if exists "portfolio_achievements_public_read" on public.portfolio_achievements;
drop policy if exists "portfolio_publications_public_read" on public.portfolio_publications;
drop policy if exists "portfolio_stats_public_read" on public.portfolio_stats;

create policy "portfolio_profile_public_read" on public.portfolio_profile for select to anon using (true);
create policy "portfolio_sections_public_read" on public.portfolio_sections for select to anon using (true);
create policy "portfolio_links_public_read" on public.portfolio_links for select to anon using (true);
create policy "portfolio_projects_public_read" on public.portfolio_projects for select to anon using (true);
create policy "portfolio_experiences_public_read" on public.portfolio_experiences for select to anon using (true);
create policy "portfolio_skill_groups_public_read" on public.portfolio_skill_groups for select to anon using (true);
create policy "portfolio_achievements_public_read" on public.portfolio_achievements for select to anon using (true);
create policy "portfolio_publications_public_read" on public.portfolio_publications for select to anon using (true);
create policy "portfolio_stats_public_read" on public.portfolio_stats for select to anon using (true);
`);

console.log(upsert('portfolio_profile', [
  'id',
  'name',
  'logo_text',
  'logo_accent',
  'role_prefix',
  'use_role_article',
  'hero_roles',
  'hero_description',
  'primary_cta_label',
  'primary_cta_href',
  'secondary_cta_label',
  'secondary_cta_href',
  'site_title',
  'meta_description',
  'og_title',
  'og_description',
  'twitter_title',
  'twitter_description',
  'about_body',
  'publication_read_more_label',
  'publication_read_more_icon_class',
  'contact_headline',
  'contact_subtitle',
  'contact_cta_label',
  'contact_cta_href',
  'contact_cta_icon_class',
  'footer_copyright_template',
], [{
  id: sqlText('main'),
  name: sqlText(settings.hero.eyebrow),
  logo_text: sqlText(settings.logo.text),
  logo_accent: sqlText(settings.logo.accent),
  role_prefix: sqlText(settings.hero.rolePrefix),
  use_role_article: sqlBool(settings.hero.useRoleArticle),
  hero_roles: sqlTextArray(settings.hero.roles),
  hero_description: sqlText(settings.hero.description),
  primary_cta_label: sqlText(settings.hero.primaryCta.label),
  primary_cta_href: sqlText(settings.hero.primaryCta.href),
  secondary_cta_label: sqlText(settings.hero.secondaryCta.label),
  secondary_cta_href: sqlText(settings.hero.secondaryCta.href),
  site_title: sqlText(settings.siteTitle),
  meta_description: sqlText(settings.metaDescription),
  og_title: sqlText(settings.ogTitle),
  og_description: sqlText(settings.ogDescription),
  twitter_title: sqlText(settings.twitterTitle),
  twitter_description: sqlText(settings.twitterDescription),
  about_body: sqlJsonb(settings.about.body),
  publication_read_more_label: sqlText(settings.publicationCard.readMoreLabel),
  publication_read_more_icon_class: sqlText(settings.publicationCard.readMoreIconClass),
  contact_headline: sqlText(settings.contact.headline),
  contact_subtitle: sqlText(settings.contact.subtitle),
  contact_cta_label: sqlText(settings.contact.cta.label),
  contact_cta_href: sqlText(settings.contact.cta.href),
  contact_cta_icon_class: sqlText(settings.contact.cta.iconClass),
  footer_copyright_template: sqlText(settings.footer.copyrightTemplate),
}]));

console.log(upsert('portfolio_sections', ['id', 'title', 'href', 'show_nav', 'sort_order'], sectionRows.map(([id, title, href, showNav], index) => ({
  id: sqlText(id),
  title: sqlText(title),
  href: sqlText(href),
  show_nav: sqlBool(showNav),
  sort_order: sqlNumber(index + 1),
}))));

console.log(upsert('portfolio_links', ['id', 'label', 'icon_class', 'href', 'value', 'show_hero', 'show_footer', 'show_contact', 'sort_order'], Array.from(linkByHref.values()).map((link, index) => ({
  id: sqlText(link.id),
  label: sqlText(link.label),
  icon_class: sqlText(link.icon_class),
  href: sqlText(link.href),
  value: sqlText(link.value),
  show_hero: sqlBool(link.show_hero),
  show_footer: sqlBool(link.show_footer),
  show_contact: sqlBool(link.show_contact),
  sort_order: sqlNumber(index + 1),
}))));

console.log(upsert('portfolio_projects', ['id', 'title', 'icon', 'description', 'highlights', 'tags', 'sort_order'], defaultContent.projects.map((project, index) => ({
  id: sqlText(`project-${index + 1}`),
  title: sqlText(project.title),
  icon: sqlText(project.icon),
  description: sqlText(project.description),
  highlights: sqlTextArray(project.highlights),
  tags: sqlTextArray(project.tags),
  sort_order: sqlNumber(index + 1),
}))));

console.log(upsert('portfolio_experiences', ['id', 'company', 'role', 'period', 'bullets', 'tags', 'sort_order'], defaultContent.experiences.map((experience, index) => ({
  id: sqlText(`experience-${index + 1}`),
  company: sqlText(experience.company),
  role: sqlText(experience.role),
  period: sqlText(experience.period),
  bullets: sqlTextArray(experience.bullets),
  tags: sqlTextArray(experience.tags),
  sort_order: sqlNumber(index + 1),
}))));

console.log(upsert('portfolio_skill_groups', ['id', 'category', 'icon', 'items', 'sort_order'], defaultContent.skillGroups.map((group, index) => ({
  id: sqlText(`skill-group-${index + 1}`),
  category: sqlText(group.category),
  icon: sqlText(group.icon),
  items: sqlTextArray(group.items),
  sort_order: sqlNumber(index + 1),
}))));

console.log(upsert('portfolio_achievements', ['id', 'title', 'subtitle', 'icon', 'color', 'sort_order'], defaultContent.achievements.map((achievement, index) => ({
  id: sqlText(`achievement-${index + 1}`),
  title: sqlText(achievement.title),
  subtitle: sqlText(achievement.subtitle),
  icon: sqlText(achievement.icon),
  color: sqlText(achievement.color),
  sort_order: sqlNumber(index + 1),
}))));

console.log(upsert('portfolio_publications', ['id', 'title', 'venue', 'year', 'badge', 'badge_class', 'link', 'sort_order'], defaultContent.publications.map((publication, index) => ({
  id: sqlText(`publication-${index + 1}`),
  title: sqlText(publication.title),
  venue: sqlText(publication.venue),
  year: sqlText(publication.year),
  badge: sqlText(publication.badge),
  badge_class: sqlText(publication.badgeClass),
  link: sqlText(publication.link),
  sort_order: sqlNumber(index + 1),
}))));

console.log(upsert('portfolio_stats', ['id', 'value', 'label', 'sort_order'], defaultContent.stats.map((stat, index) => ({
  id: sqlText(`stat-${index + 1}`),
  value: sqlText(stat.value),
  label: sqlText(stat.label),
  sort_order: sqlNumber(index + 1),
}))));
