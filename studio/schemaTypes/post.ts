import {defineField, defineType} from 'sanity'
import {bodyField, doctorRef, imageField, medicalReviewField, slugField, stringList} from './shared'
import {seoField} from './seo'
import {analyse, type Article} from '../components/seoAnalysis'

/** Blog article (W-06, W-07). Mirrors `posts` in src/content.config.ts. Medical text: approved by Dr. A. Uday Kiran. */
export const post = defineType({
  name: 'post',
  title: 'Article',
  type: 'document',
  groups: [
    {name: 'main', title: 'Main', default: true},
    {name: 'seo', title: 'SEO'},
    {name: 'review', title: 'Medical review'},
    {name: 'extras', title: 'Key points, references, links'},
  ],
  fields: [
    defineField({name: 'title', title: 'Title', type: 'string', group: 'main', validation: (r) => r.required()}),
    {...slugField, group: 'main', options: {source: 'title'}},
    defineField({name: 'excerpt', title: 'Excerpt', type: 'text', rows: 2, group: 'main', validation: (r) => r.required()}),
    defineField({name: 'lead', title: 'Standfirst', type: 'text', rows: 2, group: 'main'}),
    defineField({name: 'category', title: 'Category', type: 'string', group: 'main', validation: (r) => r.required()}),
    defineField({name: 'publishedOn', title: 'Published on', type: 'date', group: 'main', validation: (r) => r.required()}),
    defineField({
      name: 'updatedOn', title: 'Last updated', group: 'main', type: 'date',
      description: 'Set when the article is meaningfully revised. Tells Google to re-crawl it. Leave empty if never updated.',
      validation: (r) => r.custom((v, ctx) => {
        const pub = (ctx.document as any)?.publishedOn
        return !v || !pub || v >= pub ? true : 'Cannot be before the published date'
      }),
    }),
    defineField({name: 'readingMinutes', title: 'Reading minutes', type: 'number', group: 'main', validation: (r) => r.required().integer().positive()}),
    defineField({name: 'author', title: 'Author', type: 'string', group: 'main'}),
    {...imageField('cover', 'Cover'), group: 'main'},
    defineField({name: 'coverAlt', title: 'Cover alt text', type: 'string', group: 'main', validation: (r) => r.custom((v, ctx) => (!(ctx.document as any)?.cover || v ? true : 'A cover needs alt text'))}),
    defineField({name: 'featured', title: 'Featured', type: 'boolean', group: 'main', initialValue: false}),
    defineField({name: 'draft', title: 'Draft (not published)', type: 'boolean', group: 'main', initialValue: false}),
    {...doctorRef('medicallyReviewedBy', 'Medically reviewed by', true), group: 'review'},
    defineField({name: 'reviewedOn', title: 'Reviewed on', type: 'date', group: 'review', validation: (r) => r.required()}),
    {...medicalReviewField, group: 'review'},
    defineField({name: 'relatedService', title: 'Primary service page', type: 'reference', to: [{type: 'service'}], group: 'extras'}),
    defineField({
      name: 'related', title: 'Related links', description: '2–4 internal links with descriptive labels.', group: 'extras', type: 'array',
      validation: (r) => r.max(4),
      of: [{type: 'object', fields: [
        {name: 'href', type: 'string', description: 'Internal path, starts with /', validation: (r) => r.required().custom((v?: string) => (!v || v.startsWith('/') ? true : 'Must start with /'))},
        {name: 'label', type: 'string', validation: (r) => r.required()},
      ], preview: {select: {title: 'label', subtitle: 'href'}}}],
    }),
    {...stringList('keyPoints', 'Key points'), group: 'extras'},
    {...stringList('references', 'References', 'Clinical guideline or peer-reviewed sources.'), group: 'extras'},
    {...bodyField, group: 'main'},
    {...seoField, group: 'seo'},
  ],
  orderings: [{title: 'Newest', name: 'newest', by: [{field: 'publishedOn', direction: 'desc'}]}],
  // The list shows each article's SEO score, like an SEO plugin's posts column (duplicate-keyword check excluded).
  preview: {
    select: {
      title: 'title', slug: 'slug', excerpt: 'excerpt', body: 'body', seo: 'seo', medicalReview: 'medicalReview',
      keyPoints: 'keyPoints', references: 'references', related: 'related', relatedService: 'relatedService',
      cover: 'cover', coverAlt: 'coverAlt',
    },
    prepare: (doc: Article) => {
      const {score} = analyse(doc)
      const dot = score >= 80 ? '🟢' : score >= 50 ? '🟠' : '🔴'
      return {title: doc.title, subtitle: `${dot} SEO ${score} · review ${doc.medicalReview ?? 'pending'}`, media: doc.cover as any}
    },
  },
})
