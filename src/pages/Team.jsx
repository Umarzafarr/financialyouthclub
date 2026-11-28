import { useEffect, useState } from 'react'
import { useContent } from '../content.jsx'
import Features from '../components/Features.jsx'
import { Reveal, PageHero, initials, Ext, Arrow, Logo } from '../components/ui.jsx'
import { Icon } from '../components/icons.jsx'

function Person({ p, delay, h }) {
  const [open, setOpen] = useState(false)
  const list = open ? p.credentials : p.credentials.slice(0, 3)
  const body = <>
      <h3>{p.name}</h3>
      <div className="role">{p.role}</div>
      {p.bio && <p className="bio">{p.bio}</p>}
      {list.length > 0 && <ul className="creds">{list.map((c, i) => <li key={i}>{c}</li>)}</ul>}
      {p.credentials.length > 3 && <button className="more" onClick={() => setOpen(o => !o)}>{open ? 'Show less' : `+ ${p.credentials.length - 3} more`}</button>}
      {p.linkedin && <div><Ext href={p.linkedin} className="more">LinkedIn ↗</Ext></div>}
  </>
  if (h) return (
    <Reveal className="person h" delay={delay}>
      <div className="ph">{p.photo ? <img src={p.photo} alt={p.name} loading="lazy" /> : <span className="initials">{initials(p.name)}</span>}</div>
      <div>{body}</div>
    </Reveal>
  )
  return (
    <Reveal className="person" delay={delay}>
      <div className="ph">{p.photo ? <img src={p.photo} alt={p.name} loading="lazy" /> : <span className="initials">{initials(p.name)}</span>}</div>
      <h3>{p.name}</h3>
      <div className="role">{p.role}</div>
      {p.bio && <p className="bio">{p.bio}</p>}
      {list.length > 0 && <ul className="creds">{list.map((c, i) => <li key={i}>{c}</li>)}</ul>}
      {p.credentials.length > 3 && <button className="more" onClick={() => setOpen(o => !o)}>{open ? 'Show less' : `+ ${p.credentials.length - 3} more`}</button>}
      {p.linkedin && <div><Ext href={p.linkedin} className="more">LinkedIn ↗</Ext></div>}
    </Reveal>
  )
}

function SpeakerModal({ s, onClose }) {
  useEffect(() => {
    const k = e => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', k); document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', k); document.body.style.overflow = '' }
  }, [])
  return (
    <div className="modal-bg" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()} role="dialog" aria-label={s.name}>
        <div className="ph"><img src={s.photo} alt={s.name} /></div>
        <div className="bd">
          <button className="x" onClick={onClose} aria-label="Close">×</button>
          <div className="role">FYC Expert Network</div>
          <h2 style={{ fontSize: '1.8rem', paddingRight: 40 }}>{s.name}</h2>
          <p className="topic">{s.topic}</p>
          <ul className="creds">{s.credentials.map((c, i) => <li key={i}>{c}</li>)}</ul>
          <div className="links">
            {s.youtube && <Ext href={s.youtube} className="btn sm">Watch session ↗</Ext>}
            {s.linkedin && <Ext href={s.linkedin} className="btn sm ghost">LinkedIn ↗</Ext>}
            {s.instagram && <Ext href={s.instagram} className="btn sm ghost">Instagram post ↗</Ext>}
          </div>
          {!s.youtube && <p className="muted mt2 mb0" style={{ fontSize: '.85rem' }}>Session recording coming soon.</p>}
        </div>
      </div>
    </div>
  )
}

function Speaker({ s, onOpen, delay }) {
  return (
    <Reveal delay={delay}>
      <div className="spk">
        <div className="ph">{s.photo ? <img src={s.photo} alt={s.name} loading="lazy" /> : null}</div>
        <h3>{s.name}</h3>
        <div className="t">{s.credentials[0] || s.topic}</div>
        <div className="socials">
          {s.linkedin && <a className="s-li" href={s.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Icon.linkedin /></a>}
          {s.instagram && <a className="s-ig" href={s.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><Icon.instagram /></a>}
          {s.youtube && <a className="s-yt" href={s.youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube"><Icon.youtube /></a>}
        </div>
        <button className="btn sm" onClick={() => onOpen(s)}>View Profile & Topic <Arrow /></button>
      </div>
    </Reveal>
  )
}

export default function Team() {
  const c = useContent()
  const [founder, ...rest] = c.team
  const [sel, setSel] = useState(null)
  const [all, setAll] = useState(false)
  const tp = c.teamPage || {}
  const tail = rest.length % 4 === 1 || rest.length % 4 === 2 ? rest.length % 4 : 0
  const officers = tail ? rest.slice(0, -tail) : rest
  const lastRow = tail ? rest.slice(-tail) : []
  const shown = all ? c.speakers : c.speakers.slice(0, 8)
  return (
    <>
      <PageHero dark eyebrow="Leadership & expert network" title="The people behind FYC" lead="Youth-led. Purpose-driven. Impact-focused. A global team of students and professionals dedicated to democratising financial literacy." />

      <section className="section dark" style={{ paddingTop: 40 }}>
        <div className="wrap founder">
          <Reveal className="frame" variant="scale"><img src={founder.photo} alt={founder.name} /></Reveal>
          <div>
            <Reveal className="eyebrow">Founder</Reveal>
            <Reveal as="h2" delay={60} className="mb0">{founder.name}</Reveal>
            <Reveal className="role" delay={100} style={{ marginTop: 10, fontSize: '.8rem' }}>{founder.role}</Reveal>
            <Reveal as="blockquote" delay={150} className="mt2">{c.founder.ideologyLead}</Reveal>
            <Reveal as="p" delay={200} className="lead">{c.founder.ideology}</Reveal>
            <Reveal delay={250}>
              <ul className="creds" style={{ columns: '2 260px', columnGap: 28, color: '#b8c5dc' }}>
                {founder.credentials.map((x, i) => <li key={i} style={{ breakInside: 'avoid', borderColor: 'rgba(255,255,255,.12)' }}>{x}</li>)}
              </ul>
            </Reveal>
          </div>
        </div>
        <div className="wrap"><Features founder={c.founder} dark /></div>
      </section>

      <section className="section tight">
        <div className="wrap"><Reveal className="quote-band" variant="scale"><p>“{c.founder.quote}”</p></Reveal></div>
      </section>

      <section className="section" style={{ paddingTop: 40 }}>
        <div className="wrap">
          <div className="sec-head"><div><Reveal className="eyebrow">Executive leadership</Reveal><Reveal as="h2" delay={60}>Officers & department heads</Reveal></div></div>
          <div className="grid g4" style={{ rowGap: 56 }}>
            {officers.map((p, i) => <Person key={p.id} p={p} delay={(i % 4) * 70} />)}
          </div>
          {lastRow.length > 0 && (
            <div className={`grid g${lastRow.length}`} style={{ marginTop: 40 }}>
              {lastRow.map((p, i) => <Person key={p.id} p={p} h delay={i * 70} />)}
            </div>
          )}
        </div>
      </section>

      <section className="section alt">
        <div className="wrap">
          <div className="sec-head"><div><Reveal className="eyebrow">Strategic advisory</Reveal><Reveal as="h2" delay={60}>Board of advisors</Reveal></div></div>
          <div className={`grid ${c.advisors.length === 1 ? '' : 'g2'}`}>
            {c.advisors.map((p, i) => <Person key={p.id} p={p} h delay={(i % 2) * 70} />)}
          </div>
        </div>
      </section>

      <section className="section spk-sec" id="experts">
        <div className="wrap">
          <div className="sec-center">
            <Reveal className="eyebrow">{tp.speakersEyebrow || 'FYC Expert Network & Guest Speakers'}</Reveal>
            <Reveal as="h2" delay={60}>{tp.speakersTitle || 'Learn directly from industry leaders'}</Reveal>
            {tp.speakersLead && <Reveal as="p" delay={120}>{tp.speakersLead}</Reveal>}
          </div>
          <div className="speakers">
            {shown.map((s, i) => <Speaker key={s.id} s={s} onOpen={setSel} delay={(i % 4) * 60} />)}
          </div>
          {c.speakers.length > 8 && (
            <div className="viewall">
              <button className="btn sky" onClick={() => setAll(a => !a)}>
                {all ? 'Show fewer mentors' : `View All ${c.speakers.length} Expert Mentors (${c.speakers.length - 8} More)`}
              </button>
            </div>
          )}
          {c.mentorOrgs?.length > 0 && <div className="orgs-title">{tp.orgsTitle || 'Mentors representing leading global organizations & universities'}</div>}
        </div>
        {c.mentorOrgs?.length > 0 && (
          <div className="marquee">
            <div className="marquee-track" style={{ animationDuration: '45s' }}>
              {[...c.mentorOrgs, ...c.mentorOrgs].map((o, i) => <span className="lchip" key={i}><Logo name={o.name} logo={o.logo} /><b>{o.name}</b></span>)}
            </div>
          </div>
        )}
      </section>
      {sel && <SpeakerModal s={sel} onClose={() => setSel(null)} />}
    </>
  )
}
