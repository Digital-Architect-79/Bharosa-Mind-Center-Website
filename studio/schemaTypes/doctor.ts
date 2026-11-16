import {defineField, defineType} from 'sanity'
import {bodyField, imageField, orderField, slugField, stringList} from './shared'

/**
 * Doctor (W-04, W-05). Mirrors `doctors` in src/content.config.ts. Facts only (NMC): degrees, registration,
 * languages, availability. Never invent a value: a missing field renders as nothing.
 */
export const doctor = defineType({
  name: 'doctor',
  title: 'Doctor',
  type: 'document',
  groups: [
    {name: 'main', title: 'Main', default: true},
    {name: 'profile', title: 'Profile page'},
    {name: 'schedule', title: 'Schedule'},
  ],
  fields: [
    defineField({name: 'name', title: 'Name', type: 'string', group: 'main', validation: (r) => r.required()}),
    {...slugField, group: 'main', options: {source: 'name'}},
    defineField({name: 'listed', title: 'Listed on the site', description: 'Only once confirmed to consult here (D-044).', type: 'boolean', group: 'main', initialValue: false}),
    defineField({name: 'role', title: 'Role', description: 'e.g. "Consultant psychiatrist"', type: 'string', group: 'main', validation: (r) => r.required()}),
    defineField({name: 'degrees', title: 'Degrees', type: 'array', of: [{type: 'string'}], group: 'main', validation: (r) => r.required().min(1)}),
    defineField({name: 'registration', title: 'Registration', description: 'e.g. "TMC Reg. No. …". Never invented.', type: 'string', group: 'main'}),
    {...stringList('languages', 'Languages'), group: 'main'},
    defineField({name: 'experienceYears', title: 'Years of experience', type: 'number', group: 'main', validation: (r) => r.integer().positive()}),
    defineField({name: 'practisingSince', title: 'Practising since (year)', type: 'number', group: 'main', validation: (r) => r.integer().min(1950)}),
    {...stringList('focus', 'Focus areas'), group: 'main'},
    defineField({name: 'hours', title: 'Hours', type: 'string', group: 'schedule'}),
    defineField({name: 'branch', title: 'Branch', type: 'string', group: 'main', options: {list: ['banjara-hills', 'lb-nagar', 'kothapet', 'achampet']}, initialValue: 'banjara-hills'}),
    {...imageField('photo', 'Photo'), group: 'main'},
    defineField({name: 'photoAlt', title: 'Photo alt text', type: 'string', group: 'main', validation: (r) => r.custom((v, ctx) => (!(ctx.document as any)?.photo || v ? true : 'A photo needs alt text'))}),
    {...orderField, group: 'main'},
    defineField({name: 'isFounder', title: 'Founder', type: 'boolean', group: 'main', initialValue: false}),
    defineField({name: 'bookable', title: 'Bookable', type: 'boolean', group: 'main', initialValue: true}),
    defineField({name: 'shortName', title: 'Short name', description: '"Dr. Uday Kiran"', type: 'string', group: 'profile'}),
    defineField({name: 'headline', title: 'Headline', type: 'string', group: 'profile'}),
    defineField({name: 'qualifications', title: 'Qualifications with institutions', type: 'string', group: 'profile'}),
    defineField({name: 'highlight', title: 'Highlight', description: 'One verifiable fact', type: 'string', group: 'profile'}),
    defineField({
      name: 'specialties', title: 'Filter chips', type: 'array', group: 'main', of: [{type: 'string'}],
      options: {list: ['psychiatry', 'child-and-adolescent', 'clinical-psychology', 'addiction']},
    }),
    defineField({name: 'consultLine', title: 'Booking card line', type: 'string', group: 'schedule'}),
    defineField({name: 'aboutLead', title: 'About: lead', type: 'text', rows: 3, group: 'profile'}),
    defineField({
      name: 'schedule', title: 'Schedule', group: 'schedule', type: 'array',
      of: [{type: 'object', fields: [{name: 'day', type: 'string', validation: (r) => r.required()}, {name: 'time', type: 'string', validation: (r) => r.required()}], preview: {select: {title: 'day', subtitle: 'time'}}}],
    }),
    defineField({name: 'scheduleNote', title: 'Schedule note', type: 'string', group: 'schedule'}),
    defineField({name: 'scheduleConfirmed', title: 'Schedule confirmed', description: 'Off = example hours, blocks production.', type: 'boolean', group: 'schedule', initialValue: false}),
    defineField({
      name: 'journey', title: 'Journey', group: 'profile', type: 'array',
      of: [{type: 'object', fields: [{name: 'when', type: 'string', validation: (r) => r.required()}, {name: 'title', type: 'string', validation: (r) => r.required()}, {name: 'text', type: 'text', rows: 2}]}],
    }),
    defineField({
      name: 'recognition', title: 'Recognition', group: 'profile', type: 'array',
      of: [{type: 'object', fields: [{name: 'title', type: 'string', validation: (r) => r.required()}, {name: 'text', type: 'text', rows: 2, validation: (r) => r.required()}]}],
    }),
    defineField({name: 'featuredIn', title: 'Featured in', type: 'string', group: 'profile'}),
    defineField({
      name: 'books', title: 'Books', group: 'profile', type: 'array',
      of: [{type: 'object', fields: [
        {name: 'title', type: 'string', validation: (r) => r.required()},
        {name: 'text', type: 'text', rows: 2, validation: (r) => r.required()},
        {name: 'cover', type: 'image'},
        {name: 'coverAlt', type: 'string'},
      ]}],
    }),
    defineField({name: 'quote', title: 'Quote', group: 'profile', type: 'object', fields: [{name: 'text', type: 'text', rows: 3}, {name: 'attribution', type: 'string'}]}),
    {...bodyField, group: 'profile'},
  ],
  orderings: [{title: 'Order', name: 'order', by: [{field: 'order', direction: 'asc'}]}],
  preview: {select: {title: 'name', subtitle: 'role', media: 'photo'}},
})
