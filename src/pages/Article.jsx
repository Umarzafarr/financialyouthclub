import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useContent } from '../content.jsx'
import { Markdown } from '../md.jsx'
import { Reveal, initials } from '../components/ui.jsx'
import NotFound from './NotFound.jsx'

export default function Article() {
  const { slug } = useParams()
  const c = useContent()
  const a = c.articles.find(x => x.slug === slug)
  const [p, setP] = useState(0)
  useEffect(() => {
    const on = () => { const h = document.documentElement; setP(h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight)) }
    window.addEventListener('scroll', on, { passive: true }); return () => window.removeEventListener('scroll', on)
  }, [])
  if (!a) return <NotFound />
  const others = c.articles.filter(x => x.slug !== slug).slice(0, 2)
  return (
    <article className="article">
      <div className="progress" style={{ width: '100%', transform: `scaleX(${p})` }} />
      <header className="page-hero">
        <div className="wrap article-head">
          <div className="crumbs"><Link to="/articles">Articles</Link> / {a.series}</div>
          <span className="tag">{a.category}</span>
          <h1 className="mt2" style={{ fontSize: 'clamp(2.2rem,4.6vw,3.8rem)' }}>{a.title}</h1>
          <div className="credits"><span>{a.credits}</span>{a.date && <span>· {a.date}</span>}</div>
        </div>
      </header>
      <div className="wrap" style={{ marginTop: -1 }}>
        <Reveal className="frame" variant="scale" style={{ aspectRatio: '21/9', marginTop: 48 }}><img src={a.cover} alt="" /></Reveal>
      </div>
      <section className="section" style={{ paddingTop: 56 }}>
        <div className="narrow">
          <Markdown text={a.body} />
          <div className="byline">
            <div className="eyebrow" style={{ marginBottom: 6 }}>Credits</div>
            <p className="mb0">{a.credits}</p>
            <div className="names">{a.authors.map(n => <span key={n}><span className="avatar">{initials(n)}</span>{n}</span>)}</div>
          </div>
          {others.length > 0 && (
            <div className="mt4">
              <div className="eyebrow">Keep reading</div>
              <div className="grid g2">
                {others.map(o => <Link key={o.slug} to={`/articles/${o.slug}`} className="card"><span className="tag">{o.category}</span><h3 className="mt2" style={{ fontSize: '1.2rem' }}>{o.title}</h3><span className="textlink">Read →</span></Link>)}
              </div>
            </div>
          )}
        </div>
      </section>
    </article>
  )
}
