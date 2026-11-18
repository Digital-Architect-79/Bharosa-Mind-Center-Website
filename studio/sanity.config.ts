import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {schemaTypes} from './schemaTypes'
import {structure} from './structure'
import {pagePath, withRedirectOnSlugChange} from './actions/publishWithRedirect'

export default defineConfig({
  name: 'default',
  title: 'Bharosa Mind Center',

  projectId: 'p5wugvm9',
  dataset: 'production',

  plugins: [structureTool({structure}), visionTool()],

  schema: {
    types: schemaTypes,
  },

  document: {
    // Publishing a page with a new address keeps the old URL working (automatic redirect).
    actions: (prev, ctx) =>
      ctx.schemaType in pagePath ? prev.map((a) => (a.action === 'publish' ? withRedirectOnSlugChange(a) : a)) : prev,
  },
})
