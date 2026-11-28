import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useContent } from '../content.jsx'
import { Reveal, PageHero, Arrow, Ext } from '../components/ui.jsx'
import { Icon } from '../components/icons.jsx'

const isExt = u => /^https?:/.test(u || '')
function Go({ href, className, children }) {
  if (!href) return null
  return isExt(href) ? <Ext href={href} className={className}>{children}</Ext> : <Link to={href} className={className}>{children}</Link>
}
const Bold = ({ text }) => {
  const m = /^([^:]{2,60}):\s(.*)$/.exec(text)
  return m ? <><b>{m[1]}:</b> {m[2]}</> : text
}
const cols = n => (n >= 4 ? 'g4' : n === 3 ? 'g3' : n === 2 ? 'g2' : '')

function Block({ b }) {
  const items = b.items || []
  const head = (b.title || (b.text && b.type !== 'note' && b.type !== 'theme')) && b.type !== 'note' && b.type !== 'theme'
    ? <>{b.title && <h3>{b.type === 'people' && <span style={{ color: '#F59E0B', display: 'inline-flex', width: 22 }}><Icon.trophy /></span>}{b.title}</h3>}{b.text && <p className="bt">{b.text}</p>}</>
    : null
  let body = null
  switch (b.type) {
    case 'note':
      body = <div className="note">{b.title && <h4>{b.title}</h4>}<p>{b.text}</p></div>
      break
    case 'theme':
      body = <div className="theme"><div className="kicker">{b.title || 'Official Primary Theme'}</div><blockquote>{b.text}</blockquote>{items.map((it, i) => <p key={i}>{it.text || it.title}</p>)}</div>
      break
    case 'cards':
      body = <div className={`grid ${cols(items.length)}`}>{items.map((it, i) => (
        <div className="lb" key={i}>
          <h4>{it.title}</h4>
          {it.subtitle && <div className="sub">{it.subtitle}</div>}
          {it.text && <p>{it.text}</p>}
          {it.bullets?.length > 0 && <ul>{it.bullets.map((x, j) => <li key={j}><Bold text={x} /></li>)}</ul>}
          {it.link && <Go href={it.link} className="textlink">Learn more →</Go>}
        </div>))}</div>
      break
    case 'lists':
      body = <div className={`grid ${cols(Math.min(items.length, 2))}`}>{items.map((it, i) => (
        <div className="gbox" key={i}><h4>{it.title}</h4><ul className="checks" style={{ margin: 0 }}>{(it.bullets || []).map((x, j) => <li key={j}><Bold text={x} /></li>)}</ul></div>))}</div>
      break
    case 'people':
      body = <div className="hof">{items.map((it, i) => {
        const inner = <><span><span className="yr">{it.tag}</span><b>{it.title}</b><small>{it.subtitle}</small></span>{it.link && <span className="li"><Icon.linkedin /></span>}</>
        return it.link ? <a key={i} className="hcard" href={it.link} target="_blank" rel="noopener noreferrer">{inner}</a> : <div key={i} className="hcard">{inner}</div>
      })}</div>
      break
    case 'divisions':
    case 'winners':
      body = <div className={`grid ${cols(Math.min(items.length, 3))}`}>{items.map((it, i) => (
        <div className="wbox" key={i}>
          {it.tag && <span className="tg">{it.tag}</span>}
          <h4>{it.title}</h4>
          {it.subtitle && <div className="sub">{b.type === 'divisions' ? <Bold text={it.subtitle} /> : <span className="muted" style={{ fontWeight: 600 }}>{it.subtitle}</span>}</div>}
          {it.text && <p>{it.text}</p>}
          {it.link && <Go href={it.link} className="lnk">{b.type === 'winners' ? 'View Winner Announcement Post →' : 'Learn more →'}</Go>}
        </div>))}</div>
      break
    case 'modules':
      body = <div className="grid g3">{items.map((it, i) => {
        const inner = <>{it.tag && <span className="tg">{it.tag}</span>}<h4>{it.title}</h4>{it.text && <p>{it.text}</p>}</>
        return it.link ? <Go key={i} href={it.link} className="module">{inner}</Go> : <div key={i} className="module">{inner}</div>
      })}</div>
      break
    case 'events':
      body = <div className="stackc">{items.map((it, i) => (
        <div className="evc" key={i}>
          <div className="top">
            <div>{it.tag && <span className="org">{it.tag}</span>}<h4>{it.title}</h4>{it.subtitle && <div className="sp">{it.subtitle}</div>}</div>
            {it.badge && <span className="price">{it.badge}</span>}
          </div>
          {it.text && <p>{it.text}</p>}
          {it.bullets?.length > 0 && <div className="gbox">{it.bullets.map((x, j) => <p key={j}><Bold text={x} /></p>)}</div>}
          {it.link && <Go href={it.link} className="btn sky sm caps">Register / learn more ↗</Go>}
        </div>))}</div>
      break
    default:
      body = b.text ? <p>{b.text}</p> : null
  }
  return <Reveal className="blk">{head}{body}</Reveal>
}

function Track({ t }) {
  return (
    <article className="track" id={t.id}>
      <div className="banner" style={{ backgroundImage: t.image ? `url(${t.image})` : undefined }}>
        <div className="chips2">{t.chip && <span className="c1">{t.chip}</span>}{t.meta && <span className="c2">{t.meta}</span>}</div>
        <h2>{t.title}</h2>
      </div>
      <div className="tbody">
        {t.intro && <p className="intro">{t.intro}</p>}
        {t.stats?.length > 0 && (
          <div className="tstats">{t.stats.map((s, i) => <div key={i}><b>{s.value}</b><span>{s.label}</span></div>)}</div>
        )}
        {(t.blocks || []).map((b, i) => <Block key={i} b={b} />)}
        {(t.cta?.url || t.more) && (
          <div className="tcta">
            {t.cta?.url && <Go href={t.cta.url} className="btn sky caps">{t.cta.label || 'Apply now'} <Arrow /></Go>}
            {t.more && <Link to={t.more} className="btn ghost">{t.moreLabel || 'Full program details'} <Arrow /></Link>}
          </div>
        )}
      </div>
    </article>
  )
}

export default function Programs() {
  const c = useContent()
  const pg = c.programsPage
  const { hash } = useLocation()
  const [f, setF] = useState('all')
  useEffect(() => {
    const id = hash.replace('#', '')
    if (id && pg.tracks.some(t => t.id === id)) {
      setF('all')
      setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 120)
    }
  }, [hash])
  const list = pg.tracks.filter(t => f === 'all' || t.id === f)
  return (
    <>
      <PageHero eyebrow={pg.eyebrow} title={pg.title} lead={pg.lead} />
      <section className="section" style={{ paddingTop: 24 }}>
        <div className="wrap">
          <div className="ofilters">
            <button className={f === 'all' ? 'on' : ''} onClick={() => setF('all')}>All Programs & Tracks</button>
            {pg.tracks.map(t => <button key={t.id} className={f === t.id ? 'on' : ''} onClick={() => setF(t.id)}>{t.filter}</button>)}
          </div>
          <div key={f} className="page-enter">
            {list.map(t => <Track key={t.id} t={t} />)}
          </div>
        </div>
      </section>
    </>
  )
}
