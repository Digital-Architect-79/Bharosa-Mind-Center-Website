import {defineField, defineType} from 'sanity'
import {doctorRef, imageField, orderField, slugField} from './shared'

/** Home "Hear it from our doctors" video. Mirrors `videos` in src/content.config.ts. Captions are medical text. */
export const video = defineType({
  name: 'video',
  title: 'Video',
  type: 'document',
  fields: [
    defineField({name: 'title', title: 'Caption', type: 'string', validation: (r) => r.required()}),
    {...slugField, options: {source: 'title'}},
    defineField({name: 'tag', title: 'Tag', description: 'Chip on the thumbnail, e.g. "OCD"', type: 'string', validation: (r) => r.required()}),
    defineField({name: 'youtube', title: 'YouTube link', description: 'Shorts or normal link', type: 'url'}),
    imageField('cover', 'Own thumbnail'),
    defineField({name: 'coverAlt', title: 'Thumbnail alt text', type: 'string', validation: (r) => r.custom((v, ctx) => (!(ctx.document as any)?.cover || v ? true : 'A cover needs alt text'))}),
    doctorRef('speaker', 'Speaker', true),
    defineField({name: 'show', title: 'Show on the site', type: 'boolean', initialValue: true}),
    orderField,
  ],
  orderings: [{title: 'Order', name: 'order', by: [{field: 'order', direction: 'asc'}]}],
  preview: {select: {title: 'title', subtitle: 'tag', media: 'cover'}},
})
