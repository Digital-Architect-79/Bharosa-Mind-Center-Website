/**
 * One-off import: copies the website's Markdown content (../src/content/) into this Sanity dataset.
 * Safe to re-run: each file maps to a fixed document id and is replaced, not duplicated.
 *
 *   pnpm import:markdown            # dry run: prints what would be written
 *   pnpm import:markdown -- --write # writes to the dataset
 *   pnpm import:markdown -- --only updates,highlights --write # only these folders; other documents are untouched
 *
 * Runs through `sanity exec --with-user-token`, so it uses your own Sanity login. No token is stored anywhere.
 */
import {createHash} from 'node:crypto'
import {readdir, readFile} from 'node:fs/promises'
import {basename, dirname, join, relative, resolve} from 'node:path'
import {fileURLToPath} from 'node:url'
import {getCliClient} from 'sanity/cli'
import {parse} from 'yaml'

const CONTENT = fileURLToPath(new URL('../../src/content/', import.meta.url))
const write = process.argv.includes('--write')
const onlyArg = process.argv[process.argv.indexOf('--only') + 1]
const only = process.argv.includes('--only') ? new Set(onlyArg?.split(',')) : undefined
const client = getCliClient({apiVersion: '2025-02-19'})

type Ref = {field: string; to: string; many?: boolean}
/** `slug` turns the file name into the page address, e.g. "2026-10-19-bathukamma" → "bathukamma". */
type Config = {type: string; refs?: Ref[]; images?: string[]; slug?: (file: string) => string}

/** Which frontmatter fields are references or images. Everything else is copied as is. */
const collections: Record<string, Config> = {
  doctors: {type: 'doctor', images: ['photo', 'books[].cover']},
  services: {
    type: 'service',
    refs: [
      {field: 'related', to: 'service', many: true},
      {field: 'doctors', to: 'doctor', many: true},
      {field: 'reviewedBy', to: 'doctor'},
    ],
  },
  posts: {
    type: 'post',
    refs: [
      {field: 'medicallyReviewedBy', to: 'doctor'},
      {field: 'relatedService', to: 'service'},
    ],
    images: ['cover'],
  },
  branches: {type: 'branch'},
  faqs: {type: 'faq', refs: [{field: 'reviewedBy', to: 'doctor'}]},
  videos: {type: 'video', refs: [{field: 'speaker', to: 'doctor'}], images: ['cover']},
  // News: the file's date prefix is not part of the URL (/news/<slug>/), so it is not part of the page address.
  updates: {type: 'update', images: ['photo', 'cardPhoto', 'gallery[].image'], slug: (f) => f.replace(/^\d{4}-\d{2}-\d{2}-/, '')},
  // Highlights: the number prefix only ordered the files; `order` does that in Sanity.
  highlights: {type: 'highlight', images: ['photo'], slug: (f) => f.replace(/^\d+-/, '')},
}

/** Stable document id for a type and slug. Slugs may contain "/" (faqs/hub/...), which ids may not. */
export const docId = (type: string, slug: string) => `${type}-${slug.replace(/\//g, '--')}`

async function mdFiles(dir: string): Promise<string[]> {
  const out: string[] = []
  for (const e of await readdir(dir, {withFileTypes: true})) {
    const p = join(dir, e.name)
    if (e.isDirectory()) out.push(...(await mdFiles(p)))
    else if (e.name.endsWith('.md')) out.push(p)
  }
  return out.sort()
}

const key = (v: unknown) => createHash('sha1').update(JSON.stringify(v)).digest('hex').slice(0, 12)

/** Sanity needs a `_key` on every object inside an array. */
function withKeys(v: unknown): unknown {
  if (Array.isArray(v)) {
    return v.map((item, i) =>
      item && typeof item === 'object' && !Array.isArray(item)
        ? {_key: key([i, item]), ...(withKeys(item) as object)}
        : withKeys(item),
    )
  }
  if (v && typeof v === 'object') return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, withKeys(x)]))
  return v
}

const uploaded = new Map<string, string>()
async function uploadImage(file: string): Promise<{_type: 'image'; asset: {_type: 'reference'; _ref: string}}> {
  let id = uploaded.get(file)
  if (!id) {
    if (write) {
      const asset = await client.assets.upload('image', await readFile(file), {filename: basename(file)})
      id = asset._id
    } else id = `image-dry-run-${basename(file)}`
    uploaded.set(file, id)
  }
  return {_type: 'image', asset: {_type: 'reference', _ref: id}}
}

async function main() {
  const docs: Record<string, unknown>[] = []
  for (const [dir, cfg] of Object.entries(collections)) {
    if (only && !only.has(dir)) continue
    for (const file of await mdFiles(join(CONTENT, dir))) {
      const text = await readFile(file, 'utf8')
      const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/)
      if (!m) throw new Error(`No front matter: ${file}`)
      const data = (parse(m[1]) ?? {}) as Record<string, any>
      const body = m[2].trim()
      const name = relative(join(CONTENT, dir), file).replace(/\.md$/, '').split('\\').join('/')
      const slug = cfg.slug ? cfg.slug(name) : name

      for (const r of cfg.refs ?? []) {
        const v = data[r.field]
        if (v == null) continue
        const ref = (s: string) => ({_type: 'reference', _ref: docId(r.to, s)})
        data[r.field] = r.many ? (v as string[]).map(ref) : ref(v)
      }
      for (const path of cfg.images ?? []) {
        const [arr, field] = path.split('[].')
        const resolveImg = async (p: string) => uploadImage(resolve(dirname(file), p))
        if (field) {
          for (const item of (data[arr] as Record<string, any>[] | undefined) ?? []) {
            if (item[field]) item[field] = await resolveImg(item[field])
          }
        } else if (data[path]) data[path] = await resolveImg(data[path])
      }

      docs.push({
        ...(withKeys(data) as object),
        _id: docId(cfg.type, slug),
        _type: cfg.type,
        slug: {_type: 'slug', current: slug},
        ...(body ? {body} : {}),
      })
    }
  }

  const counts = docs.reduce<Record<string, number>>((a, d) => ({...a, [d._type as string]: (a[d._type as string] ?? 0) + 1}), {})
  console.log(`${docs.length} documents, ${uploaded.size} images:`, counts)
  if (!write) {
    console.log('Dry run. Re-run with --write to import.')
    return
  }
  // One transaction, so references between new documents resolve.
  const tx = client.transaction()
  for (const d of docs) tx.createOrReplace(d as any)
  await tx.commit({visibility: 'async'})
  console.log(`Imported into ${client.config().projectId}/${client.config().dataset}.`)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
