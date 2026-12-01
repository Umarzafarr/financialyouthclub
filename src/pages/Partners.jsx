import { useEffect, useState } from 'react'
import { useContent } from '../content.jsx'
import { Reveal, PageHero, Ext, Arrow, Logo } from '../components/ui.jsx'

const CATS = ['Finance & Wealth Building', 'Research & Academic', 'Media & Community']
const host = u => (u || '').replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')

function PartnerModal({ p, tone, onClose }) {
  useEffect(() => {
    const k = e => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', k); document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', k); document.body.style.overflow = '' }
  }, [])
  return (
    <div className="modal-bg" onClick={onClose}>
      <div className="modal single" onClick={e => e.stopPropagation()} role="dialog" aria-label={p.name}>
        <div className="bd">
          <button className="x" onClick={onClose} aria-label="Close">×</button>
          {p.tag && <span className={`tag ${tone}`}>{p.tag}</span>}
          <h2 style={{ fontSize: '1.7rem', marginTop: 14, paddingRight: 40 }}>{p.name}</h2>
          <div className="role">{p.category}</div>
          <div className="kicker" style={{ marginTop: 18, marginBottom: 8 }}>About the Organization & Initiative</div>
          <p className="muted">{p.description}</p>
          <div className="links">
            {p.url && <Ext href={p.url} className="btn sky">Visit Official Website ↗</Ext>}
            <button className="btn ghost" onClick={onClose}>Close</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Partners() {
  const c = useContent()
  const cats = [...CATS, ...new Set(c.partners.map(p => p.category).filter(x => !CATS.includes(x)))]
  const [cat, setCat] = useState('All')
  const [sel, setSel] = useState(null)
  const list = c.partners.filter(p => cat === 'All' || p.category === cat)
  const t = c.techPartner
  const tone = p => `pt${Math.max(0, cats.indexOf(p.category)) % 6}`
  return (
    <>
      <PageHero dark eyebrow="Collaborations" title="A global network of youth-led partners" lead="Finance and wealth-building initiatives, research and academic partners, and media and community organisations working alongside FYC." />

      <section className="tech-wrap">
        <div className="wrap">
          <Reveal className="tech" variant="scale">
            <div className="mark">{t.logo ? <img src={t.logo} alt="" /> : 'V'}</div>
            <div>
              <div className="eyebrow" style={{ marginBottom: 10 }}>{t.label}</div>
              <h3>{t.name}</h3>
              <p className="mb0">{t.description}</p>
            </div>
            <Ext href={t.url} className="btn sky">Visit <Arrow /></Ext>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="sec-center" style={{ marginBottom: 28 }}>
            <Reveal className="eyebrow">Global Partner Network</Reveal>
            <Reveal as="h2" delay={60}>Our Partner Organizations</Reveal>
          </div>
          <div className="filters" style={{ justifyContent: 'center' }}>
            <button className={cat === 'All' ? 'on' : ''} onClick={() => setCat('All')}>All Partners ({c.partners.length})</button>
            {cats.map(x => <button key={x} className={cat === x ? 'on' : ''} onClick={() => setCat(x)}>{x}</button>)}
          </div>
          <div className="grid g3" key={cat}>
            {list.map((p, i) => (
              <Reveal key={p.name} delay={(i % 3) * 60}>
                <div className="card hover partner">
                  <div className="phead"><Logo name={p.name.replace(/ [–(].*$/, '')} logo={p.logo} />{p.tag && <span className={`ptag ${tone(p)}`}>{p.tag}</span>}</div>
                  <h3>{p.name}</h3>
                  <div className="cat">{p.category}</div>
                  <p>{p.description}</p>
                  <div className="acts">
                    <button onClick={() => setSel(p)}>Read More Details →</button>
                    {p.url && <Ext href={p.url} className="btn sm ghost">Visit Site ↗</Ext>}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      {sel && <PartnerModal p={sel} tone={tone(sel)} onClose={() => setSel(null)} />}
    </>
  )
}
