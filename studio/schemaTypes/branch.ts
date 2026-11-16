import {defineField, defineType} from 'sanity'
import {bodyField, slugField} from './shared'

/** Branch (W-10, W-12). Mirrors `branches` in src/content.config.ts. */
export const branch = defineType({
  name: 'branch',
  title: 'Branch',
  type: 'document',
  fields: [
    defineField({name: 'name', title: 'Name', description: '"Mind Center"', type: 'string', validation: (r) => r.required()}),
    {...slugField, options: {source: 'area'}},
    defineField({name: 'area', title: 'Area', type: 'string', validation: (r) => r.required()}),
    defineField({name: 'kind', title: 'Kind', description: '"Outpatient and day care"', type: 'string', validation: (r) => r.required()}),
    defineField({name: 'summary', title: 'Summary', type: 'text', rows: 2, validation: (r) => r.required()}),
    defineField({name: 'href', title: 'Page path', description: 'e.g. /lb-nagar/', type: 'string', validation: (r) => r.required()}),
    defineField({name: 'phone', title: 'Phone', type: 'string'}),
    defineField({name: 'badge', title: 'Badge', description: 'e.g. "NABH-accredited", only when the certificate is held', type: 'string'}),
    defineField({name: 'shortName', title: 'Short name', type: 'string'}),
    defineField({name: 'imageCaption', title: 'Photo placeholder caption', type: 'string'}),
    defineField({name: 'address', title: 'Address', type: 'text', rows: 2}),
    defineField({name: 'postalCode', title: 'Postal code', type: 'string'}),
    defineField({name: 'hours', title: 'Hours', type: 'string'}),
    defineField({name: 'order', title: 'Order', type: 'number', validation: (r) => r.required()}),
    bodyField,
  ],
  orderings: [{title: 'Order', name: 'order', by: [{field: 'order', direction: 'asc'}]}],
  preview: {select: {title: 'name', subtitle: 'area'}},
})
