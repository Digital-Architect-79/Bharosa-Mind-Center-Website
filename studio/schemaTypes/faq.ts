import {defineField, defineType} from 'sanity'
import {hubCategoryIds} from '../../src/lib/faq-hub-categories'
import {bodyField, doctorRef, medicalReviewField, orderField, slugField} from './shared'

/**
 * FAQ (D-046). Mirrors `faqs` in src/content.config.ts. The answer is the body. `topic` places it on the home or
 * day care page; `hub` places it on /mental-health-faqs/. Hub-only entries use slug `hub/<anchor>` and topic `hub`.
 * Answers may use fact tokens such as {phone} or {fee}, filled from site.ts at build.
 */
export const faq = defineType({
  name: 'faq',
  title: 'FAQ',
  type: 'document',
  fields: [
    defineField({name: 'q', title: 'Question', type: 'string', validation: (r) => r.required()}),
    {...slugField, options: {source: 'q'}, description: 'Hub-only answers: hub/<anchor>.'},
    defineField({name: 'topic', title: 'Topic', type: 'string', options: {list: ['first-visit', 'day-care', 'privacy', 'fees', 'general', 'hub']}, validation: (r) => r.required()}),
    orderField,
    {...bodyField, title: 'Answer (Markdown)'},
    medicalReviewField,
    doctorRef('reviewedBy', 'Reviewed by'),
    defineField({name: 'reviewedOn', title: 'Reviewed on', type: 'date'}),
    defineField({
      name: 'hub', title: 'FAQ hub', type: 'object', options: {collapsible: true, collapsed: true},
      fields: [
        {name: 'n', title: 'Tracker row', type: 'number', validation: (r) => r.required().integer().min(1).max(100)},
        {name: 'category', type: 'string', options: {list: [...hubCategoryIds]}, validation: (r) => r.required()},
        {name: 'anchor', type: 'string', description: 'Default: the slug', validation: (r) => r.regex(/^[a-z0-9-]+$/)},
        {name: 'question', type: 'string', description: 'Default: the question above'},
        {name: 'service', title: 'Mapped page', type: 'string', validation: (r) => r.required().custom((v?: string) => (!v || v.startsWith('/') ? true : 'Must start with /'))},
        {name: 'also', title: 'Also on', type: 'array', of: [{type: 'string'}]},
      ],
    }),
  ],
  orderings: [{title: 'Order', name: 'order', by: [{field: 'order', direction: 'asc'}]}],
  preview: {select: {title: 'q', subtitle: 'topic'}},
})
