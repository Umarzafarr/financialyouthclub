import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useContent } from '../content.jsx'
import { Markdown, headings } from '../md.jsx'
import { Reveal, PageHero, Arrow } from '../components/ui.jsx'
import NotFound from './NotFound.jsx'

function useActive(ids) {
  const [on, setOn] = useState(ids[0])
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && setOn(e.target.id)), { rootMargin: '-20% 0px -70% 0px' })
    ids.forEach(id => { const el = document.getElementById(id); el && io.observe(el) })
    return () => io.disconnect()
  }, [ids.join()])
  return on
}

export default function ProgramDetail() {
  const { slug } = useParams()
  const c = useContent()
  const p = c.programs.find(x => x.slug === slug)
  const toc = p ? headings(p.body) : []
  const active = useActive(toc.map(t => t.id))
  if (!p) return <NotFound />
  return (
    <>
      <PageHero crumbs={[{ label: 'Programs', to: '/programs' }, { label: p.name }]} title={p.name} lead={p.tagline}>
        <div className="row mt2">{p.meta.map(m => <span className="tag" key={m}>{m}</span>)}</div>
        {p.cta?.url && <a className="btn sky mt4" href={p.cta.url} target="_blank" rel="noopener noreferrer">{p.cta.label} <Arrow /></a>}
      </PageHero>

      {p.stats?.length > 0 && (
        <section style={{ paddingTop: 8 }}>
          <div className="wrap"><div className="tstats" style={{ margin: 0 }}>{p.stats.map((s, i) => <div key={i}><b>{s.value}</b><span>{s.label}</span></div>)}</div></div>
        </section>
      )}

      <section className="section">
        <div className="wrap prog-layout">
          <aside className="toc">
            <div className="eyebrow" style={{ marginBottom: 12 }}>On this page</div>
            {toc.map(t => <a key={t.id} href={`#${t.id}`} className={active === t.id ? 'on' : ''}>{t.text}</a>)}
            {p.hallOfFame?.length > 0 && <a href="#hall-of-fame" className={active === 'hall-of-fame' ? 'on' : ''}>Hall of Fame</a>}
          </aside>
          <div>
            <Reveal><Markdown text={p.body} /></Reveal>
            {p.hallOfFame?.length > 0 && (
              <div id="hall-of-fame" className="mt4" style={{ scrollMarginTop: 100 }}>
                <div className="prose"><h2>{p.slug === 'essay-competition' ? 'Previous Winners' : 'Hall of Fame'}</h2></div>
                <div className="hof">
                  {p.hallOfFame.map((h, i) => {
                    const href = h.linkedin || h.post
                    const inner = <span><span className="yr">{h.year}</span><b>{h.name}</b><small>{[h.country, h.school].filter(Boolean).join(' • ')}</small></span>
                    return <Reveal key={i} delay={i * 50}>{href ? <a className="hcard" href={href} target="_blank" rel="noopener noreferrer">{inner}</a> : <div className="hcard">{inner}</div>}</Reveal>
                  })}
                </div>
                {p.note && <p className="muted mt2">{p.note}</p>}
              </div>
            )}
            {p.cta?.url && (
              <Reveal className="cta mt4">
                <div className="eyebrow">Get involved</div>
                <h2 style={{ fontSize: 'clamp(1.6rem,2.6vw,2.2rem)' }}>Ready to take part?</h2>
                <a className="btn sky" href={p.cta.url} target="_blank" rel="noopener noreferrer">{p.cta.label} <Arrow /></a>
              </Reveal>
            )}
            <div className="mt4"><Link to="/programs" className="textlink">← All programs</Link></div>
          </div>
        </div>
      </section>
    </>
  )
}
