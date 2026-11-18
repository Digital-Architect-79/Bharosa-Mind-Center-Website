import {defineField} from 'sanity'
import {SeoPanel} from '../components/SeoPanel'

/**
 * Search settings for an article. Mirrors `seo` on `posts` in src/content.config.ts.
 * Everything is optional: an empty title or description falls back to the article title and excerpt.
 * The panel above the fields scores the article live, like an SEO plugin would (see components/SeoPanel.tsx).
 * NMC rules apply here too: no "best", "top", "leading", "No. 1", "cure" or "guaranteed".
 */
export const seoField = defineField({
  name: 'seo',
  title: 'Search (SEO)',
  type: 'object',
  components: {input: SeoPanel},
  options: {collapsible: false},
  fields: [
    defineField({
      name: 'focusKeyword',
      title: 'Focus keyword',
      description: 'The main phrase someone types into Google to find this article, e.g. "anxiety treatment Hyderabad".',
      type: 'string',
      validation: (r) => r.max(60),
    }),
    defineField({
      name: 'keywords',
      title: 'Related keywords',
      description: 'Up to 5 other phrases the article answers. Used in structured data and the score.',
      type: 'array',
      of: [{type: 'string'}],
      options: {layout: 'tags'},
      validation: (r) => r.max(5),
    }),
    defineField({
      name: 'title',
      title: 'SEO title',
      description: 'Shown as the blue link in Google. Leave empty to use the article title. Aim for 30–60 characters; " · Bharosa Mind Center" is added automatically.',
      type: 'string',
      validation: (r) => [
        r.max(70).error('Google cuts titles longer than about 60 characters.'),
        r.max(60).warning('Over 60 characters: Google may cut the end.'),
      ],
    }),
    defineField({
      name: 'description',
      title: 'Meta description',
      description: 'The grey text under the link in Google. Leave empty to use the excerpt. Aim for 120–160 characters.',
      type: 'text',
      rows: 3,
      validation: (r) => [
        r.max(200).error('Far too long for a search snippet.'),
        r.max(160).warning('Over 160 characters: Google may cut the end.'),
        r.min(50).warning('Under 50 characters: Google may write its own.'),
      ],
    }),
  ],
})
