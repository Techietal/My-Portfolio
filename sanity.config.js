import { visionTool } from '@sanity/vision';
import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { CogIcon } from '@sanity/icons';
import { orderableDocumentListDeskItem } from '@sanity/orderable-document-list';
import { dataset, projectId } from './sanity/env.js';
import { schemaTypes } from './sanity/schemaTypes/index.js';

const singletonTypes = ['siteSettings', 'aboutSection', 'contactSection', 'footer'];
const orderedTypes = ['stat', 'experience', 'project', 'publication', 'skillGroup', 'achievement', 'socialLink'];
const singleton = (S, typeName, title, icon) => S.listItem().title(title).icon(icon).child(S.document().schemaType(typeName).documentId(typeName).title(title));

export default defineConfig({
  name: 'portfolio',
  title: 'Lohith Portfolio',
  projectId: projectId || 'missing-project-id',
  dataset,
  basePath: '/studio',
  plugins: [
    structureTool({
      structure: (S, context) => S.list().title('Portfolio content').items([
        singleton(S, 'siteSettings', 'Site Settings', CogIcon),
        singleton(S, 'aboutSection', 'About Section'),
        singleton(S, 'contactSection', 'Contact Section'),
        singleton(S, 'footer', 'Footer'),
        S.divider(),
        ...orderedTypes.map((type) => orderableDocumentListDeskItem({ type, S, context })),
        S.divider(),
        ...S.documentTypeListItems().filter((item) => ![...singletonTypes, ...orderedTypes].includes(item.getId())),
      ]),
    }),
    visionTool(),
  ],
  schema: { types: schemaTypes },
});
