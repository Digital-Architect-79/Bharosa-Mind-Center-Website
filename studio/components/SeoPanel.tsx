import {useEffect, useMemo, useState} from 'react'
import {useClient, useFormValue, type ObjectInputProps} from 'sanity'
import {analyse, BRAND_SUFFIX, type Article, type Check} from './seoAnalysis'

const SITE = 'www.bharosamindcenter.com'
const colour = (score: number) => (score >= 80 ? '#1f8a4c' : score >= 50 ? '#c27c0e' : '#c0392b')
const icon = (ok: Check['ok']) => (ok === true ? '✔' : ok === 'warn' ? '!' : '✘')
const iconColour = (ok: Check['ok']) => (ok === true ? '#1f8a4c' : ok === 'warn' ? '#c27c0e' : '#c0392b')
const cut = (s: string, n: number) => (s.length > n ? s.slice(0, n - 1).trimEnd() + '…' : s)

/**
 * SEO tab of an article: a Google result preview and a live score with a checklist, above the normal fields.
 * Studio only; nothing here reaches the website.
 */
export function SeoPanel(props: ObjectInputProps) {
  const doc = (useFormValue([]) ?? {}) as Article & {_id?: string}
  const client = useClient({apiVersion: '2025-02-19'})
  const keyword = doc.seo?.focusKeyword?.trim().toLowerCase() ?? ''
  const [usedElsewhere, setUsedElsewhere] = useState(false)

  useEffect(() => {
    if (!keyword) return setUsedElsewhere(false)
    const id = (doc._id ?? '').replace(/^drafts\./, '')
    const t = setTimeout(() => {
      client
        .fetch<number>(
          `count(*[_type == "post" && !(_id in [$id, "drafts." + $id]) && lower(seo.focusKeyword) == $kw])`,
          {id, kw: keyword},
        )
        .then((n) => setUsedElsewhere(n > 0))
        .catch(() => setUsedElsewhere(false))
    }, 600)
    return () => clearTimeout(t)
  }, [keyword, doc._id, client])

  const {checks, score} = useMemo(() => analyse(doc, {keywordUsedElsewhere: usedElsewhere}), [doc, usedElsewhere])
  const title = (doc.seo?.title || doc.title || 'Article title') + BRAND_SUFFIX
  const description = doc.seo?.description || doc.excerpt || 'Meta description'
  const groups = [...new Set(checks.map((c) => c.group))]

  return (
    <div style={{display: 'grid', gap: 20}}>
      <div style={{border: '1px solid rgba(128,128,128,.3)', borderRadius: 8, padding: 16, display: 'grid', gap: 16}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
          <div
            aria-label={`SEO score ${score} out of 100`}
            style={{
              width: 64, height: 64, borderRadius: '50%', display: 'grid', placeItems: 'center', flexShrink: 0,
              border: `6px solid ${colour(score)}`, fontSize: 20, fontWeight: 700, color: colour(score),
            }}
          >
            {score}
          </div>
          <div style={{fontSize: 13, lineHeight: 1.5}}>
            <strong>SEO score {score}/100</strong>
            <div style={{opacity: 0.75}}>
              Aim for 80+. Green ✔ passes, amber ! nearly there, red ✘ fix it. The score is a guide: clear, accurate
              medical text always comes first.
            </div>
          </div>
        </div>

        <div style={{background: '#fff', color: '#202124', borderRadius: 8, padding: 14, fontFamily: 'arial, sans-serif'}}>
          <div style={{fontSize: 12, color: '#4d5156'}}>{SITE} › blog › {doc.slug?.current || 'page-address'}</div>
          <div style={{fontSize: 20, color: '#1a0dab', lineHeight: 1.3, margin: '2px 0'}}>{cut(title, 62)}</div>
          <div style={{fontSize: 14, color: '#4d5156', lineHeight: 1.58}}>{cut(description, 160)}</div>
        </div>

        {groups.map((g) => (
          <div key={g}>
            <div style={{fontSize: 12, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '.04em', opacity: 0.7, marginBottom: 6}}>{g}</div>
            <ul style={{listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: 4, fontSize: 13}}>
              {checks.filter((c) => c.group === g).map((c) => (
                <li key={c.label} style={{display: 'flex', gap: 8}}>
                  <span aria-hidden style={{color: iconColour(c.ok), fontWeight: 700, width: 14}}>{icon(c.ok)}</span>
                  <span>{c.label}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      {props.renderDefault(props)}
    </div>
  )
}
