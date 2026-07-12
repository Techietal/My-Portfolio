import { defineArrayMember, defineField, defineType } from 'sanity';
import {
  BarChartIcon, BookIcon, ChartUpwardIcon, CodeIcon, CogIcon,
  DocumentIcon, DocumentTextIcon, LinkIcon, UserIcon,
} from '@sanity/icons';
import { orderRankField, orderRankOrdering } from '@sanity/orderable-document-list';

const required = (rule) => rule.required();
const ordered = [defineField({ name: 'order', type: 'number', validation: required })];
const orderable = (type) => [orderRankField({ type }), ...ordered];
const stringArray = (name, title = name) => defineField({ name, title, type: 'array', of: [defineArrayMember({ type: 'string' })] });
const sectionFields = [
  defineField({ name: 'title', type: 'string', validation: required }),
  defineField({ name: 'number', type: 'string', validation: required }),
  defineField({ name: 'note', type: 'string', validation: required }),
  defineField({ name: 'href', type: 'string', validation: required }),
  defineField({ name: 'showInNav', type: 'boolean', initialValue: false }),
];

const sectionMeta = defineType({ name: 'sectionMeta', title: 'Section metadata', type: 'object', fields: sectionFields });
const cta = defineType({ name: 'cta', title: 'Call to action', type: 'object', fields: [
  defineField({ name: 'label', type: 'string', validation: required }),
  defineField({ name: 'href', type: 'string', validation: required }),
  defineField({ name: 'iconClass', type: 'string' }),
] });

export const siteSettings = defineType({
  name: 'siteSettings', title: 'Site Settings', type: 'document', icon: CogIcon,
  groups: [{ name: 'hero', title: 'Hero' }, { name: 'sections', title: 'Sections & navigation' }, { name: 'seo', title: 'SEO' }, { name: 'person', title: 'Person schema' }],
  fields: [
    defineField({ name: 'name', type: 'string', validation: required }),
    defineField({ name: 'logoText', type: 'string', validation: required }),
    defineField({ name: 'logoAccent', type: 'string', validation: required }),
    defineField({ name: 'rolePrefix', type: 'string', group: 'hero', validation: required }),
    defineField({ name: 'heroEyebrow', type: 'string', group: 'hero', validation: required }),
    defineField({ name: 'useRoleArticle', type: 'boolean', group: 'hero', initialValue: true }),
    stringArray('heroRoles', 'Hero roles'),
    defineField({ name: 'heroTagline', type: 'string', group: 'hero', validation: required }),
    defineField({ name: 'heroDescription', type: 'text', group: 'hero', validation: required }),
    stringArray('heroBadges', 'Hero badges'),
    defineField({ name: 'primaryCta', type: 'cta', group: 'hero', validation: required }),
    defineField({ name: 'secondaryCta', type: 'cta', group: 'hero', validation: required }),
    defineField({ name: 'portrait', type: 'image', options: { hotspot: true }, validation: required }),
    defineField({ name: 'portraitAlt', type: 'string', validation: required }),
    defineField({ name: 'navLinks', type: 'array', group: 'sections', of: [defineArrayMember({ type: 'object', fields: [defineField({ name: 'label', type: 'string', validation: required }), defineField({ name: 'href', type: 'string', validation: required })] })] }),
    defineField({ name: 'uiLabels', type: 'object', group: 'sections', fields: [defineField({ name: 'navToggle', type: 'string', validation: required }), defineField({ name: 'socialLinks', type: 'string', validation: required }), defineField({ name: 'heroHighlights', type: 'string', validation: required })] }),
    defineField({ name: 'sectionTitles', type: 'object', group: 'sections', fields: ['about', 'experience', 'projects', 'publications', 'skills', 'achievements', 'contact'].map((name) => defineField({ name, type: 'sectionMeta' })) }),
    defineField({ name: 'publicationReadMoreLabel', type: 'string', validation: required }),
    defineField({ name: 'publicationReadMoreIconClass', type: 'string', validation: required }),
    defineField({ name: 'siteTitle', type: 'string', group: 'seo', validation: required }),
    defineField({ name: 'metaDescription', type: 'text', rows: 3, group: 'seo', validation: required }),
    defineField({ name: 'keywords', type: 'string', group: 'seo', validation: required }),
    defineField({ name: 'ogTitle', type: 'string', group: 'seo', validation: required }),
    defineField({ name: 'ogDescription', type: 'text', rows: 3, group: 'seo', validation: required }),
    defineField({ name: 'ogImage', type: 'image', options: { hotspot: true }, group: 'seo', validation: required }),
    defineField({ name: 'twitterTitle', type: 'string', group: 'seo', validation: required }),
    defineField({ name: 'twitterDescription', type: 'text', rows: 3, group: 'seo', validation: required }),
    defineField({ name: 'canonicalUrl', type: 'url', group: 'seo', validation: required }),
    defineField({ name: 'personSchema', type: 'object', group: 'person', fields: [
      defineField({ name: 'alternateName', type: 'string' }), defineField({ name: 'jobTitle', type: 'string' }),
      defineField({ name: 'worksFor', type: 'string' }), defineField({ name: 'alumniOf', type: 'string' }), stringArray('knowsAbout', 'Topics'),
    ] }),
  ],
});

export const aboutSection = defineType({ name: 'aboutSection', title: 'About Section', type: 'document', icon: UserIcon, fields: [defineField({ name: 'title', type: 'string' }), defineField({ name: 'body', type: 'array', of: [defineArrayMember({ type: 'block', styles: [{ title: 'Normal', value: 'normal' }, { title: 'Heading', value: 'h3' }] })], validation: required })] });
export const stat = defineType({ name: 'stat', title: 'Stat', type: 'document', icon: ChartUpwardIcon, orderings: [orderRankOrdering], fields: [defineField({ name: 'value', type: 'string', validation: required }), defineField({ name: 'label', type: 'string', validation: required }), ...orderable('stat')] });
export const experience = defineType({ name: 'experience', title: 'Experience', type: 'document', icon: DocumentIcon, orderings: [orderRankOrdering], fields: [defineField({ name: 'role', type: 'string', validation: required }), defineField({ name: 'company', type: 'string', validation: required }), defineField({ name: 'period', type: 'string', validation: required }), stringArray('bullets'), stringArray('tags'), ...orderable('experience')] });
export const project = defineType({ name: 'project', title: 'Project', type: 'document', icon: CodeIcon, orderings: [orderRankOrdering], fields: [defineField({ name: 'title', type: 'string', validation: required }), defineField({ name: 'icon', type: 'string', validation: required }), defineField({ name: 'description', type: 'text', validation: required }), stringArray('highlights'), stringArray('tags'), ...orderable('project')] });
export const publication = defineType({ name: 'publication', title: 'Publication', type: 'document', icon: DocumentTextIcon, orderings: [orderRankOrdering], fields: [defineField({ name: 'title', type: 'string', validation: required }), defineField({ name: 'venue', type: 'string', validation: required }), defineField({ name: 'year', type: 'string', validation: required }), defineField({ name: 'badge', type: 'string', validation: required }), defineField({ name: 'badgeClass', type: 'string', validation: required }), defineField({ name: 'link', type: 'url', validation: required }), ...orderable('publication')] });
export const skillGroup = defineType({ name: 'skillGroup', title: 'Skill Group', type: 'document', icon: CodeIcon, orderings: [orderRankOrdering], fields: [defineField({ name: 'category', type: 'string', validation: required }), defineField({ name: 'icon', type: 'string', validation: required }), stringArray('items'), ...orderable('skillGroup')] });
export const achievement = defineType({ name: 'achievement', title: 'Achievement', type: 'document', icon: BarChartIcon, orderings: [orderRankOrdering], fields: [defineField({ name: 'title', type: 'string', validation: required }), defineField({ name: 'subtitle', type: 'string', validation: required }), defineField({ name: 'icon', type: 'string', validation: required }), defineField({ name: 'color', type: 'string', validation: required }), ...orderable('achievement')] });
export const socialLink = defineType({ name: 'socialLink', title: 'Social Link', type: 'document', icon: LinkIcon, orderings: [orderRankOrdering], fields: [defineField({ name: 'label', type: 'string', validation: required }), defineField({ name: 'iconClass', type: 'string', validation: required }), defineField({ name: 'href', type: 'string', validation: required }), defineField({ name: 'value', type: 'string' }), defineField({ name: 'showInHero', type: 'boolean', initialValue: false }), defineField({ name: 'showInFooter', type: 'boolean', initialValue: false }), defineField({ name: 'showInContact', type: 'boolean', initialValue: false }), ...orderable('socialLink')] });
export const contactSection = defineType({ name: 'contactSection', title: 'Contact Section', type: 'document', icon: LinkIcon, fields: [defineField({ name: 'headline', type: 'string', validation: required }), defineField({ name: 'subtitle', type: 'text', validation: required }), defineField({ name: 'cta', type: 'cta', validation: required })] });
export const footer = defineType({ name: 'footer', title: 'Footer', type: 'document', icon: BookIcon, fields: [defineField({ name: 'copyrightTemplate', type: 'string', validation: required })] });

export const schemaTypes = [sectionMeta, cta, siteSettings, aboutSection, stat, experience, project, publication, skillGroup, achievement, socialLink, contactSection, footer];
