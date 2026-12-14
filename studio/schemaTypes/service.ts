import {defineField, defineType} from 'sanity'
import {bodyField, doctorRef, orderField, slugField} from './shared'

const departments = ['psychiatry', 'de-addiction', 'psychology', 'child-and-teen', 'sexual-health', 'advanced-care', 'day-care']

/** Service page (W-02). Mirrors `services` in src/content.config.ts. Medical text: approved by Dr. A. Uday Kiran. */
export const service = defineType({
  name: 'service',
  title: 'Service',
  type: 'document',
  groups: [
    {name: 'main', title: 'Main', default: true},
    {name: 'sections', title: 'Sections'},
    {name: 'faq', title: 'FAQ'},
    {name: 'seo', title: 'SEO and review'},
  ],
  fields: [
    defineField({name: 'title', title: 'Title', description: 'Card and H1 noun, e.g. "Depression"', type: 'string', group: 'main', validation: (r) => r.required()}),
    {...slugField, group: 'main', options: {source: 'title'}},
    defineField({name: 'h1', title: 'H1', description: 'e.g. "Depression treatment in Banjara Hills"', type: 'string', group: 'main', validation: (r) => r.required()}),
    defineField({name: 'summary', title: 'Card summary', type: 'text', rows: 2, group: 'main', validation: (r) => r.required()}),
    defineField({name: 'lead', title: 'Lead', type: 'text', rows: 3, group: 'main', validation: (r) => r.required()}),
    defineField({name: 'icon', title: 'Icon', description: 'Figma icon name', type: 'string', group: 'main', validation: (r) => r.required()}),
    defineField({name: 'department', title: 'Department', type: 'string', group: 'main', options: {list: departments}, validation: (r) => r.required()}),
    {...orderField, group: 'main'},
    defineField({name: 'featured', title: 'Show on home grid', type: 'boolean', group: 'main', initialValue: false}),
    defineField({
      name: 'heroImage', title: 'Hero photo', group: 'main', type: 'image', options: {hotspot: true},
      description: 'Real, consented photo only. Shown on the day care page hero; other service pages do not use it yet.',
    }),
    defineField({
      name: 'heroImageAlt', title: 'Hero photo alt text', type: 'string', group: 'main',
      description: 'Describe what the photo shows. Say "hospital", never "clinic".',
      validation: (r) => r.custom((v, ctx) => ((ctx.document as {heroImage?: {asset?: unknown}})?.heroImage?.asset && !v ? 'Alt text is required with a hero photo' : true)),
    }),
    defineField({name: 'eyebrow', title: 'Hero eyebrow', type: 'string', group: 'main', initialValue: 'Condition'}),
    defineField({
      name: 'facts', title: 'Hero facts', group: 'main', type: 'array',
      of: [{type: 'object', fields: [{name: 'icon', type: 'string', validation: (r) => r.required()}, {name: 'text', type: 'string', validation: (r) => r.required()}], preview: {select: {title: 'text', subtitle: 'icon'}}}],
    }),
    defineField({name: 'signsTitle', title: 'Signs: title', description: 'Default "Signs to watch for"', type: 'string', group: 'sections'}),
    defineField({name: 'signsLead', title: 'Signs: lead', type: 'text', rows: 2, group: 'sections'}),
    defineField({name: 'signs', title: 'Signs', type: 'array', of: [{type: 'string'}], group: 'sections'}),
    defineField({name: 'treatmentsTitle', title: 'Treatments: title', type: 'string', group: 'sections'}),
    defineField({name: 'treatmentsLead', title: 'Treatments: lead', type: 'text', rows: 2, group: 'sections'}),
    defineField({
      name: 'treatments', title: 'Treatments', group: 'sections', type: 'array',
      of: [{type: 'object', fields: [{name: 'icon', type: 'string', validation: (r) => r.required()}, {name: 'title', type: 'string', validation: (r) => r.required()}, {name: 'text', type: 'text', rows: 3, validation: (r) => r.required()}]}],
    }),
    defineField({name: 'planTitle', title: 'Plan: title', type: 'string', group: 'sections'}),
    defineField({
      name: 'plan', title: 'Typical plan', group: 'sections', type: 'array',
      of: [{type: 'object', fields: [{name: 'when', type: 'string', validation: (r) => r.required()}, {name: 'title', type: 'string', validation: (r) => r.required()}, {name: 'text', type: 'text', rows: 3, validation: (r) => r.required()}]}],
    }),
    defineField({name: 'related', title: 'Often goes with', type: 'array', of: [{type: 'reference', to: [{type: 'service'}]}], group: 'sections'}),
    defineField({name: 'doctors', title: 'Doctors who treat this', type: 'array', of: [{type: 'reference', to: [{type: 'doctor'}]}], group: 'sections'}),
    defineField({name: 'doctorsTitle', title: 'Doctors: title', type: 'string', group: 'sections'}),
    defineField({name: 'whoYouSee', title: 'Who you will see', description: 'One or two sentences in the side box: who the patient sees for this service. Empty: a general sentence.', type: 'text', rows: 2, group: 'sections'}),
    defineField({name: 'faqTitle', title: 'FAQ title', type: 'string', group: 'faq'}),
    defineField({
      name: 'faqs', title: 'FAQs', description: 'Answers starting with "[" are awaiting review and stay out of structured data.', group: 'faq', type: 'array',
      of: [{type: 'object', fields: [{name: 'q', title: 'Question', type: 'string', validation: (r) => r.required()}, {name: 'a', title: 'Answer', type: 'text', rows: 4, validation: (r) => r.required()}], preview: {select: {title: 'q'}}}],
    }),
    {...doctorRef('reviewedBy', 'Reviewed by'), group: 'seo'},
    defineField({name: 'reviewedOn', title: 'Reviewed on', description: 'Leave empty until reviewed. Production builds fail without it.', type: 'date', group: 'seo'}),
    defineField({name: 'seoTitle', title: 'SEO title', type: 'string', group: 'seo'}),
    defineField({name: 'seoDescription', title: 'SEO description', type: 'text', rows: 2, group: 'seo', validation: (r) => r.required()}),
    {...bodyField, group: 'main'},
  ],
  orderings: [{title: 'Order', name: 'order', by: [{field: 'order', direction: 'asc'}]}],
  preview: {select: {title: 'title', subtitle: 'department'}},
})
