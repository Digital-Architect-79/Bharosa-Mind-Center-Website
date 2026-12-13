import {defineField, defineType} from 'sanity'
import {bodyField, imageField, slugField} from './shared'

/** Locations, as in `updates` / `highlights` in src/content.config.ts. */
export const WHERE = ['Bharosa network', 'Banjara Hills', 'LB Nagar', 'Kothapet', 'Achampet']

const alt = (image: string) => (v: unknown, ctx: {document?: Record<string, unknown>}) =>
  !ctx.document?.[image] || (typeof v === 'string' && v.trim()) ? true : 'A photo needs alt text'

/**
 * News and events from across the network (docs/updates.md): the home "News and events" row, /news/, its own page
 * /news/<page address>/ and the About page list. Mirrors `updates` in src/content.config.ts.
 * The site build rejects links or web addresses and NMC words (best, top, leading, expert, cure …) in the title,
 * summary and captions. Photos: real, consented photos supplied by Bharosa only.
 */
export const update = defineType({
  name: 'update',
  title: 'News',
  type: 'document',
  fields: [
    defineField({name: 'title', title: 'Title', description: 'Up to 90 characters. No links, no superlatives.', type: 'string', validation: (r) => r.required().max(90)}),
    {...slugField, options: {source: 'title'}, description: 'The news page address: /news/<this>/. Changing it changes the live URL (a redirect is added on publish).'},
    defineField({name: 'summary', title: 'Summary', description: 'Up to 240 characters. Shown on cards and under the title.', type: 'text', rows: 3, validation: (r) => r.required().max(240)}),
    defineField({name: 'date', title: 'Date', type: 'date', validation: (r) => r.required()}),
    defineField({name: 'where', title: 'Where', type: 'string', options: {list: WHERE}, initialValue: 'Bharosa network'}),
    imageField('photo', 'Main photo'),
    defineField({name: 'photoAlt', title: 'Main photo alt text', type: 'string', validation: (r) => r.custom(alt('photo'))}),
    defineField({name: 'photoCaption', title: 'Main photo caption', type: 'string', validation: (r) => r.max(160)}),
    imageField('cardPhoto', 'Card photo (optional)'),
    defineField({name: 'cardPhotoAlt', title: 'Card photo alt text', type: 'string', validation: (r) => r.custom(alt('cardPhoto'))}),
    defineField({
      name: 'gallery', title: 'Gallery', description: 'Up to 12 photos or press clippings.', type: 'array',
      validation: (r) => r.max(12),
      of: [{type: 'object', fields: [
        {name: 'image', type: 'image', validation: (r) => r.required()},
        {name: 'alt', title: 'Alt text', type: 'string', validation: (r) => r.required()},
        {name: 'caption', type: 'string', validation: (r) => r.max(160)},
      ], preview: {select: {title: 'caption', subtitle: 'alt', media: 'image'}}}],
    }),
    defineField({name: 'seoTitle', title: 'Search title (optional)', description: 'Up to 38 characters, when the title is too long for search results.', type: 'string', validation: (r) => r.max(38)}),
    defineField({name: 'seoDescription', title: 'Search description (optional)', type: 'string', validation: (r) => r.max(160)}),
    {...bodyField, title: 'Article text (Markdown)', description: 'Plain paragraphs. No links out.'},
    defineField({name: 'show', title: 'Show on the site', type: 'boolean', initialValue: true}),
  ],
  orderings: [{title: 'Newest first', name: 'dateDesc', by: [{field: 'date', direction: 'desc'}]}],
  preview: {select: {title: 'title', subtitle: 'date', media: 'photo'}},
})
