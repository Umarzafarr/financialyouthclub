import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useContent } from '../content.jsx'
import { Reveal, PageHero } from '../components/ui.jsx'
import { Icon } from '../components/icons.jsx'

const mins = t => Math.max(1, Math.round((t || '').split(/\s+/).length / 220))

export default function Articles() {
  const c = useContent()
  const ap = c.articlesPage || { eyebrow: 'Knowledge Hub', title: 'FYC Articles & Financial Insights', lead: '' }
  const all = [...c.articles].reverse()
  const cats = ['All', ...new Set(all.map(a => a.category))]
  const [cat, setCat] = useState('All')
  const [q, setQ] = useState('')
  const needle = q.trim().toLowerCase()
  const list = all.filter(a => (cat === 'All' || a.category === cat) &&
    (!needle || [a.title, a.excerpt, a.category, ...(a.authors || [])].join(' ').toLowerCase().includes(needle)))
  const [first, ...rest] = list
  return (
    <>
      <PageHero eyebrow={ap.eyebrow} title={ap.title} lead={ap.lead} />
      <section className="section" style={{ paddingTop: 24 }}>
        <div className="wrap">
          <div className="fbar">
            <div className="filters">{cats.map(x => <button key={x} className={cat === x ? 'on' : ''} onClick={() => setCat(x)}>{x === 'All' ? 'All Articles' : x}</button>)}</div>
            <label className="search"><Icon.search /><input type="search" placeholder="Search articles…" value={q} onChange={e => setQ(e.target.value)} aria-label="Search articles" /></label>
          </div>

          {!first && <p className="empty">No articles match your search.</p>}

          {first && (
            <Reveal key={first.slug + cat + needle}>
              <Link to={`/articles/${first.slug}`} className="card art-feature">
                <div className="frame"><img src={first.cover} alt="" /></div>
                <div className="bd">
                  <div className="fl">Featured Article</div>
                  <div className="row" style={{ marginBottom: 14 }}><span className="tag">{first.category}</span><span className="muted" style={{ fontSize: '.82rem', fontWeight: 600 }}>{mins(first.body)} min read{first.date ? ` • ${first.date}` : ''}</span></div>
                  <h2 style={{ fontSize: 'clamp(1.5rem,2.4vw,2.1rem)' }}>{first.title}</h2>
                  <p className="muted">{first.excerpt}</p>
                  <p style={{ fontSize: '.88rem' }}><b>{first.credits}</b></p>
                  <span className="btn sky" style={{ alignSelf: 'flex-start' }}>Read Article →</span>
                </div>
              </Link>
            </Reveal>
          )}

          {rest.length > 0 && (
            <div className="grid g3 mt4">
              {rest.map((a, i) => (
                <Reveal key={a.slug + cat + needle} delay={i * 70}>
                  <Link to={`/articles/${a.slug}`} className="card art-card">
                    <div className="frame"><img src={a.cover} alt="" loading="lazy" /><span className="tag">{a.category}</span></div>
                    <div className="bd">
                      <div className="mt">{mins(a.body)} min read{a.date ? ` • ${a.date}` : ''}</div>
                      <h3>{a.title}</h3>
                      <p>{a.excerpt}</p>
                      <div className="by"><span>By {a.authors.join(', ')}</span><b>Read Post →</b></div>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          )}

          {c.site.articlesHighlight && (
            <Reveal className="hl mt4">
              <div style={{ maxWidth: '58ch' }}>
                <div className="kicker">Archive</div>
                <h3 style={{ margin: '8px 0' }}>Previous Articles & Publication Highlights</h3>
                <p className="muted mb0">Our full archive of earlier articles and media features lives in the Articles highlight on Instagram.</p>
              </div>
              <a className="btn" href={c.site.articlesHighlight} target="_blank" rel="noopener noreferrer">View on Instagram ↗</a>
            </Reveal>
          )}
        </div>
      </section>
    </>
  )
}
