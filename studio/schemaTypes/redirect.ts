import {defineField, defineType} from 'sanity'

const SITE = 'https://www.bharosamindcenter.com'

/** "/old-page" → "/old-page/" (the site uses trailing slashes). */
const isPath = (v?: string) => !v || (/^\/[a-z0-9\-/._~%]*$/i.test(v) && v.endsWith('/')) || 'A site path that starts and ends with /, e.g. /blog/old-name/'

/**
 * A permanent (301-style) redirect from an old URL to its new home, so links in Google, WhatsApp shares and other
 * sites keep working and Search Console does not report the old URL as a 404.
 * Created automatically when a published article, service or doctor changes its page address
 * (studio/actions/publishWithRedirect.ts); add one by hand for any other moved or deleted page.
 * The build fails if `from` is a live page, `to` does not exist, or a redirect points to another redirect.
 */
export const redirect = defineType({
  name: 'redirect',
  title: 'Redirect',
  type: 'document',
  fields: [
    defineField({
      name: 'from', title: 'Old address', type: 'string',
      description: 'The URL that no longer exists, as a path: /blog/old-name/',
      validation: (r) => r.required().custom(isPath).custom(async (v, ctx) => {
        if (!v) return true
        const id = (ctx.document?._id ?? '').replace(/^drafts\./, '')
        const n = await ctx.getClient({apiVersion: '2025-02-19'}).fetch<number>(
          'count(*[_type == "redirect" && from == $v && !(_id in [$id, "drafts." + $id])])', {v, id})
        return n === 0 || 'Another redirect already starts at this address'
      }),
    }),
    defineField({
      name: 'to', title: 'New address', type: 'string',
      description: `Where visitors go now: a site path (/blog/new-name/) or a full ${SITE} URL.`,
      validation: (r) => r.required().custom((v, ctx) => {
        if (!v) return true
        const to = v.startsWith(SITE) ? v.slice(SITE.length) : v
        if (to === (ctx.document as any)?.from) return 'Cannot redirect a page to itself'
        return isPath(to)
      }),
    }),
    defineField({name: 'note', title: 'Why', type: 'string', description: 'Optional, for the team: e.g. "article renamed".'}),
    defineField({name: 'automatic', title: 'Created automatically', type: 'boolean', readOnly: true, initialValue: false}),
  ],
  preview: {
    select: {from: 'from', to: 'to', automatic: 'automatic'},
    prepare: ({from, to, automatic}) => ({title: `${from ?? '?'} → ${to ?? '?'}`, subtitle: automatic ? 'Automatic (page address changed)' : 'Added by hand'}),
  },
})
