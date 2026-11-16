import {defineField} from 'sanity'

/**
 * Shared fields. Field names match the website's content schemas (src/content.config.ts) one to one, so the site's
 * build-time loader can pass documents straight through. Change both together.
 */

/** Page address (the URL segment). Matches the old Markdown file name, e.g. "depression". */
export const slugField = defineField({
  name: 'slug',
  title: 'Page address',
  description: 'The last part of the URL. Lowercase words joined by hyphens. Changing it changes the live URL.',
  type: 'slug',
  validation: (r) => r.required(),
})

/** Markdown body, rendered by the website exactly like the old .md files. */
export const bodyField = defineField({
  name: 'body',
  title: 'Body (Markdown)',
  description: 'Markdown text: ## for headings, - for lists, **bold**. Medical text needs Dr. A. Uday Kiran’s approval.',
  type: 'text',
  rows: 20,
})

/** Medical review gate (D-045). Production builds fail while a published entry is pending. */
export const medicalReviewField = defineField({
  name: 'medicalReview',
  title: 'Medical review',
  description: 'Set to Approved only after Dr. A. Uday Kiran has signed off this exact text.',
  type: 'string',
  options: {list: ['pending', 'approved'], layout: 'radio'},
  initialValue: 'pending',
})

export const orderField = defineField({
  name: 'order',
  title: 'Order',
  description: 'Lower comes first.',
  type: 'number',
  initialValue: 100,
})

/** Reference to a doctor. */
export const doctorRef = (name: string, title: string, required = false) =>
  defineField({
    name,
    title,
    type: 'reference',
    to: [{type: 'doctor'}],
    validation: required ? (r) => r.required() : undefined,
  })

/** An image with required alt text on the parent (the site schemas ask for `<field>Alt`). Consented photos only. */
export const imageField = (name: string, title: string) =>
  defineField({
    name,
    title,
    description: 'Real, consented photos only. No stock or AI-generated images of people or the facility.',
    type: 'image',
  })

export const stringList = (name: string, title: string, description?: string) =>
  defineField({name, title, description, type: 'array', of: [{type: 'string'}]})
