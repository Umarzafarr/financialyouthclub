import { useState } from 'react'
import { useContent } from '../content.jsx'
import { Reveal, PageHero } from '../components/ui.jsx'

function ytId(url = '') {
  const m = /(?:youtu\.be\/|v=|embed\/|shorts\/|live\/)([\w-]{11})/.exec(url)
  return m ? m[1] : ''
}
function ytList(url = '') { const m = /[?&]list=([\w-]+)/.exec(url); return m ? m[1] : '' }

function Video({ url, title }) {
  const [play, setPlay] = useState(false)
  const id = ytId(url), list = ytList(url)
  if (!id && !list) return <div className="video">Recording coming soon</div>
  const src = id ? `https://www.youtube-nocookie.com/embed/${id}?autoplay=1${list ? `&list=${list}` : ''}` : `https://www.youtube-nocookie.com/embed/videoseries?list=${list}&autoplay=1`
  if (play) return <div className="video"><iframe src={src} title={title} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen /></div>
  return (
    <button className="video" onClick={() => setPlay(true)} style={{ border: 0, cursor: 'pointer', width: '100%', backgroundImage: id ? `url(https://i.ytimg.com/vi/${id}/hqdefault.jpg)` : undefined, backgroundSize: 'cover', backgroundPosition: 'center' }} aria-label={`Play ${title}`}>
      <span style={{ width: 64, height: 64, borderRadius: '50%', background: 'rgba(255,255,255,.92)', display: 'grid', placeItems: 'center', color: 'var(--ink)', fontSize: 22 }}>▶</span>
    </button>
  )
}

export default function Lectures() {
  const c = useContent()
  const courses = [...new Set(c.lectures.map(l => l.course))]
  const [course, setCourse] = useState('All')
  const list = c.lectures.filter(l => course === 'All' || l.course === course)
  const sessions = c.speakers.filter(s => s.youtube)
  return (
    <>
      <PageHero eyebrow="Video Learning Hub" title="Lectures & Webinars" lead="Open-access lectures from FYC courses, webinars and expert sessions — free for anyone, anywhere." />
      <section className="section">
        <div className="wrap">
          {c.site.youtube && <Reveal className="mb3"><a className="btn" href={c.site.youtube} target="_blank" rel="noopener noreferrer">Visit the FYC YouTube channel ↗</a></Reveal>}
          <div className="filters">{['All', ...courses].map(x => <button key={x} className={course === x ? 'on' : ''} onClick={() => setCourse(x)}>{x}</button>)}</div>
          <div className="grid g3">
            {list.map((l, i) => (
              <Reveal key={l.id} delay={(i % 3) * 70} className="card lec">
                <Video url={l.youtube} title={l.title} />
                <div className="bd">
                  <div className="role" style={{ marginBottom: 8 }}>{l.course}</div>
                  <h3>{l.title}</h3>
                  {l.speaker && <p className="muted mb0">with {l.speaker}</p>}
                  {l.description && <p className="muted mt2 mb0" style={{ fontSize: '.92rem' }}>{l.description}</p>}
                </div>
              </Reveal>
            ))}
          </div>
          {sessions.length > 0 && (
            <>
              <div className="sec-head mt4"><div><div className="eyebrow">Expert network</div><h2 className="mb0">Guest speaker sessions</h2></div></div>
              <div className="grid g3">
                {sessions.map(s => (
                  <Reveal key={s.id} className="card lec">
                    <Video url={s.youtube} title={s.topic} />
                    <div className="bd"><div className="role" style={{ marginBottom: 8 }}>{s.name}</div><h3>{s.topic}</h3></div>
                  </Reveal>
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </>
  )
}
