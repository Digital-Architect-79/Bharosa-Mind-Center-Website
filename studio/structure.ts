import type {StructureResolver} from 'sanity/structure'

/**
 * Studio sidebar. "Blog" first, with the lists editors use most; then every other content type.
 * Lists show published documents and drafts alike; a document goes live only when it is published.
 */
export const structure: StructureResolver = (S) =>
  S.list()
    .title('Content')
    .items([
      S.listItem()
        .title('Blog')
        .id('blog')
        .child(
          S.list()
            .title('Blog')
            .items([
              S.listItem().title('All articles').id('all-posts').child(
                S.documentTypeList('post').title('All articles').defaultOrdering([{field: 'publishedOn', direction: 'desc'}]),
              ),
              S.listItem().title('Awaiting medical review').id('posts-pending').child(
                S.documentList().title('Awaiting medical review').apiVersion('2025-02-19')
                  .filter('_type == "post" && medicalReview != "approved"'),
              ),
              S.listItem().title('Hidden (draft flag on)').id('posts-hidden').child(
                S.documentList().title('Hidden (draft flag on)').apiVersion('2025-02-19')
                  .filter('_type == "post" && draft == true'),
              ),
              S.listItem().title('Missing focus keyword').id('posts-no-keyword').child(
                S.documentList().title('Missing focus keyword').apiVersion('2025-02-19')
                  .filter('_type == "post" && !defined(seo.focusKeyword)'),
              ),
              S.divider(),
              S.listItem().title('By category').id('posts-by-category').child(async () => {
                const cats: string[] = await S.context
                  .getClient({apiVersion: '2025-02-19'})
                  .fetch('array::unique(*[_type == "post" && defined(category)].category)')
                return S.list().title('By category').items(
                  [...cats].sort().map((c) =>
                    S.listItem().title(c).id(`cat-${c.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`).child(
                      S.documentList().title(c).apiVersion('2025-02-19')
                        .filter('_type == "post" && category == $c').params({c}),
                    ),
                  ),
                )
              }),
            ]),
        ),
      S.divider(),
      ...S.documentTypeListItems().filter((i) => i.getId() !== 'post'),
    ])
