import {defineField, defineType} from 'sanity'
import {imageField, orderField, slugField, stringList} from './shared'
import {WHERE} from './update'

/** Pages a highlight may link to: `routes` keys on this site only. Mirrors HIGHLIGHT_LINKS in src/content.config.ts. */
const LINKS = [
  {title: 'LB Nagar', value: 'lbNagar'},
  {title: 'Kothapet', value: 'kothapet'},
  {title: 'Achampet', value: 'achampet'},
  {title: 'Day care', value: 'dayCare'},
  {title: 'Services', value: 'services'},
  {title: 'Contact', value: 'contact'},
  {title: 'About', value: 'about'},
]

/**
 * Home page "What's new" carousel card (docs/updates.md): openings and programmes from across the network.
 * Mirrors `highlights` in src/content.config.ts. Same NMC wording rules as News. Real, consented photos only.
 */
export const highlight = defineType({
  name: 'highlight',
  title: "What's new (home)",
  type: 'document',
  fields: [
    defineField({name: 'status', title: 'Label', description: 'Short label above the title, e.g. "Now open". Up to 24 characters.', type: 'string', validation: (r) => r.required().max(24)}),
    defineField({name: 'title', title: 'Title', description: 'Up to 70 characters.', type: 'string', validation: (r) => r.required().max(70)}),
    {...slugField, options: {source: 'title'}, description: 'Internal name only; highlights have no page of their own.'},
    defineField({name: 'summary', title: 'Summary', description: 'One line under the title. Up to 140 characters.', type: 'string', validation: (r) => r.max(140)}),
    defineField({name: 'where', title: 'Where', type: 'string', options: {list: WHERE}}),
    imageField('photo', 'Photo'),
    defineField({
      name: 'photoAlt', title: 'Photo alt text', type: 'string',
      validation: (r) => r.custom((v, ctx) => (!(ctx.document as any)?.photo || (typeof v === 'string' && v.trim()) ? true : 'A photo needs alt text')),
    }),
    defineField({name: 'link', title: 'Button links to', type: 'string', options: {list: LINKS}}),
    defineField({name: 'tagline', title: 'Details: tagline', type: 'string', validation: (r) => r.max(60)}),
    defineField({name: 'description', title: 'Details: description', type: 'text', rows: 4, validation: (r) => r.max(500)}),
    defineField({name: 'listHeading', title: 'Details: list heading', type: 'string', validation: (r) => r.max(60)}),
    {...stringList('list', 'Details: list', 'Up to 8 short items, 60 characters each.'), validation: (r: any) => r.max(8)},
    defineField({name: 'closingLine', title: 'Details: closing line', type: 'string', validation: (r) => r.max(100)}),
    orderField,
    defineField({name: 'show', title: 'Show on the site', type: 'boolean', initialValue: true}),
  ],
  orderings: [{title: 'Order', name: 'order', by: [{field: 'order', direction: 'asc'}]}],
  preview: {select: {title: 'title', subtitle: 'status', media: 'photo'}},
})
