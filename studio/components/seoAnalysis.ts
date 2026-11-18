/**
 * Article SEO score, in the spirit of an SEO plugin's content analysis. Pure functions, no network: the panel
 * runs them on every keystroke. Thresholds suit short patient-facing articles, not long-form marketing pages.
 */

export type Article = {
  title?: string
  slug?: {current?: string}
  excerpt?: string
  body?: string
  coverAlt?: string
  cover?: unknown
  keyPoints?: string[]
  references?: string[]
  related?: {href?: string}[]
  relatedService?: unknown
  medicalReview?: string
  seo?: {focusKeyword?: string; keywords?: string[]; title?: string; description?: string}
}

export type Check = {group: 'Basic' | 'Title and snippet' | 'Content' | 'Trust'; ok: boolean | 'warn'; label: string; weight: number}

export const BRAND_SUFFIX = ' · Bharosa Mind Center'

/** NMC advertising rules (CLAUDE.md rule 4). Whole words, case-insensitive. */
const BANNED = ['best', 'top', 'leading', 'no. 1', 'no 1', 'number one', 'world-class', 'world class', 'cure', 'cures', 'cured', 'guaranteed', 'guarantee', '100%']

const norm = (s = '') => s.toLowerCase().replace(/[‘’]/g, "'").replace(/\s+/g, ' ').trim()
const has = (text: string | undefined, kw: string) => !!kw && norm(text).includes(kw)
const words = (s = '') => s.replace(/[#*_>`\[\]()\-]/g, ' ').split(/\s+/).filter(Boolean)
const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

/** Markdown → plain text (good enough for counting). */
export const plain = (md = '') =>
  md
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/^#+\s*/gm, '')
    .replace(/[*_`>]/g, '')

export const bannedWordsIn = (text: string) => {
  const t = norm(text)
  return BANNED.filter((w) => new RegExp(`(^|[^a-z])${escape(w)}($|[^a-z])`).test(t))
}

export function analyse(a: Article, opts: {keywordUsedElsewhere?: boolean} = {}): {checks: Check[]; score: number} {
  const kw = norm(a.seo?.focusKeyword)
  const seoTitle = a.seo?.title || a.title || ''
  const description = a.seo?.description || a.excerpt || ''
  const slug = a.slug?.current ?? ''
  const body = a.body ?? ''
  const text = plain(body)
  const allWords = words(text)
  const wordCount = allWords.length
  const firstTenth = allWords.slice(0, Math.max(50, Math.ceil(wordCount / 10))).join(' ')
  const occurrences = kw ? (norm(text).match(new RegExp(escape(kw), 'g'))?.length ?? 0) : 0
  const density = kw && wordCount ? ((occurrences * kw.split(' ').length) / wordCount) * 100 : 0
  const headings = body.match(/^#{2,4}\s.+$/gm) ?? []
  const paragraphs = body.split(/\n\s*\n/).map((p) => words(plain(p)).length)
  const longParas = paragraphs.filter((n) => n > 150).length
  const internalLinks = (body.match(/\]\(\/[^)]*\)/g)?.length ?? 0) + (a.related?.length ?? 0) + (a.relatedService ? 1 : 0)
  const titleLen = (seoTitle + BRAND_SUFFIX).length
  const kwSlug = kw.replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
  const banned = bannedWordsIn([seoTitle, description, text].join(' '))

  const checks: Check[] = [
    {group: 'Basic', weight: 10, ok: !!kw, label: kw ? `Focus keyword set: "${kw}"` : 'Set a focus keyword'},
    {group: 'Basic', weight: 8, ok: has(seoTitle, kw), label: 'Focus keyword in the SEO title'},
    {group: 'Basic', weight: 6, ok: has(description, kw), label: 'Focus keyword in the meta description'},
    {group: 'Basic', weight: 5, ok: !!kwSlug && (slug.includes(kwSlug) || kwSlug.split('-').filter((w) => w.length > 3).every((w) => slug.includes(w))), label: 'Focus keyword in the page address (URL)'},
    {group: 'Basic', weight: 6, ok: has(firstTenth, kw), label: 'Focus keyword near the start of the article'},
    {group: 'Basic', weight: 5, ok: headings.some((h) => has(h, kw)), label: 'Focus keyword in a ## subheading'},
    {group: 'Basic', weight: 5, ok: !kw ? false : density >= 0.5 && density <= 2.5 ? true : 'warn', label: `Keyword density ${density.toFixed(1)}% (aim 0.5–2.5%, used ${occurrences}×)`},
    {group: 'Basic', weight: 4, ok: kw ? !opts.keywordUsedElsewhere : false, label: opts.keywordUsedElsewhere ? 'Another article already uses this focus keyword: pick a different one' : 'Focus keyword not used by another article'},

    {group: 'Title and snippet', weight: 6, ok: titleLen <= 60 ? (seoTitle.length >= 30 - BRAND_SUFFIX.length ? true : 'warn') : titleLen <= 70 ? 'warn' : false, label: `Title ${titleLen} characters with the brand (aim ≤ 60)`},
    {group: 'Title and snippet', weight: 3, ok: !kw ? false : norm(seoTitle).indexOf(kw) >= 0 && norm(seoTitle).indexOf(kw) <= seoTitle.length / 2, label: 'Focus keyword in the first half of the title'},
    {group: 'Title and snippet', weight: 6, ok: description.length >= 120 && description.length <= 160 ? true : description.length >= 50 && description.length <= 170 ? 'warn' : false, label: `Description ${description.length} characters (aim 120–160)`},
    {group: 'Title and snippet', weight: 3, ok: slug.length > 0 && slug.length <= 60, label: `Page address ${slug.length} characters (aim ≤ 60)`},

    {group: 'Content', weight: 8, ok: wordCount >= 800 ? true : wordCount >= 500 ? 'warn' : false, label: `${wordCount} words (aim 800+; under 500 reads as thin)`},
    {group: 'Content', weight: 4, ok: headings.length >= 2, label: `${headings.length} subheadings (aim 2+)`},
    {group: 'Content', weight: 3, ok: longParas === 0, label: longParas ? `${longParas} paragraph(s) over 150 words: split them` : 'Short, readable paragraphs'},
    {group: 'Content', weight: 5, ok: internalLinks >= 2 ? true : internalLinks === 1 ? 'warn' : false, label: `${internalLinks} internal links (service page + related links; aim 2+)`},
    {group: 'Content', weight: 3, ok: (a.keyPoints?.length ?? 0) >= 2, label: 'Key points box filled (2+ points)'},
    {group: 'Content', weight: 3, ok: !a.cover ? 'warn' : has(a.coverAlt, kw) ? true : 'warn', label: a.cover ? 'Cover alt text mentions the focus keyword' : 'No cover photo (optional; adds an image to search and shares)'},

    {group: 'Trust', weight: 5, ok: (a.references?.length ?? 0) >= 1, label: 'References to guidelines or studies'},
    {group: 'Trust', weight: 5, ok: a.medicalReview === 'approved', label: a.medicalReview === 'approved' ? 'Medical review approved' : 'Medical review pending (Dr. A. Uday Kiran)'},
    {group: 'Trust', weight: 10, ok: banned.length === 0, label: banned.length ? `Remove NMC-banned words: ${banned.join(', ')}` : 'No banned claims (best, top, cure, guaranteed …)'},
  ]

  const total = checks.reduce((s, c) => s + c.weight, 0)
  const got = checks.reduce((s, c) => s + (c.ok === true ? c.weight : c.ok === 'warn' ? c.weight / 2 : 0), 0)
  return {checks, score: Math.round((got / total) * 100)}
}
