import {useClient, type DocumentActionComponent, type DocumentActionProps} from 'sanity'

/** Live URL of each document type that has its own page. Mirrors `routes` in src/lib/site.ts. */
export const pagePath: Record<string, (slug: string) => string> = {
  post: (s) => `/blog/${s}/`,
  service: (s) => `/services/${s}/`,
  doctor: (s) => `/doctors/${s}/`,
  update: (s) => `/news/${s}/`,
}

/**
 * Wraps Publish: when a published page changes its address, create a redirect from the old URL to the new one
 * before publishing, so the old URL keeps working (no 404 in Search Console). Also:
 * - existing redirects that pointed at the old URL are moved to the new one (no redirect chains), and
 * - a redirect starting at the new URL is removed (the page moved back; no loop).
 */
export function withRedirectOnSlugChange(original: DocumentActionComponent): DocumentActionComponent {
  const Action: DocumentActionComponent = (props: DocumentActionProps) => {
    const client = useClient({apiVersion: '2025-02-19'})
    const result = original(props)
    const toPath = pagePath[props.type]
    if (!result || !toPath) return result
    return {
      ...result,
      onHandle: async () => {
        const oldSlug = (props.published as any)?.slug?.current as string | undefined
        const newSlug = (props.draft as any)?.slug?.current as string | undefined
        if (oldSlug && newSlug && oldSlug !== newSlug) {
          const from = toPath(oldSlug)
          const to = toPath(newSlug)
          const tx = client.transaction()
          tx.createOrReplace({
            _id: `redirect-auto-${props.type}-${oldSlug}`.replace(/[^a-zA-Z0-9._-]/g, '-'),
            _type: 'redirect', from, to, automatic: true, note: `Page address changed from "${oldSlug}" to "${newSlug}"`,
          })
          const pointing = await client.fetch<string[]>('*[_type == "redirect" && to == $from]._id', {from})
          for (const id of pointing) tx.patch(id, (p) => p.set({to}))
          const loops = await client.fetch<string[]>('*[_type == "redirect" && from == $to]._id', {to})
          for (const id of loops) tx.delete(id)
          await tx.commit()
        }
        result.onHandle?.()
      },
    }
  }
  Action.action = original.action
  Action.displayName = 'PublishWithRedirect'
  return Action
}
