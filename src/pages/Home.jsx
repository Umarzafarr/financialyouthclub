import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useContent } from '../content.jsx'
import { Reveal, Counter, Arrow, Ext, Logo } from '../components/ui.jsx'
import { Icon } from '../components/icons.jsx'

function Words({ text, base = 150 }) {
  return text.split(' ').map((w, i) => (
    <span key={i}><span className="w"><span style={{ animationDelay: `${base + i * 70}ms` }}>{w}</span></span>{' '}</span>
  ))
}

const FEAT_ICONS = [Icon.book, Icon.heart, Icon.users, Icon.cap]
const short = n => n.replace(/ \(.*\)$/, '').replace(/ [–—-] .*$/, '')

export default function Home() {
  const c = useContent()
  const h = c.home
  const [main, sub] = c.site.motto.split(/\s+—\s+|\s+-\s+/)
  const [tab, setTab] = useState(0)
  const t = c.techPartner
  const umar = c.team.find(p => /umar/i.test(p.name))
  return (
    <>
      <section className="hero">
        <div className="hero-bg" style={{ backgroundImage: `url(${c.site.heroImage})` }} />
        <div className="wrap hero-content">
          <div className="hero-chip"><span className="dot" /> Global hybrid non-profit · Founded 2023</div>
          <h1><Words text={main} /></h1>
          {sub && <p className="lead" style={{ animation: 'pageIn 1s .9s both' }}>{sub}</p>}
          <div className="hero-meta" style={{ animation: 'pageIn 1s 1.1s both' }}>
            <Link to="/programs" className="btn sky">Explore programs <Arrow /></Link>
            <Link to="/team" className="btn ghost" style={{ '--fg': '#fff', borderColor: 'rgba(255,255,255,.4)' }}>Meet the team</Link>
          </div>
        </div>
        <div className="scroll-cue">Scroll</div>
      </section>

      {/* Feature cards */}
      <section className="features">
        <div className="wrap grid g4">
          {(h.features || []).map((f, i) => {
            const I = FEAT_ICONS[i % FEAT_ICONS.length]
            return (
              <Reveal key={i} delay={i * 80}>
                <div className={`feat ${f.style || 'white'}`}>
                  <span className="ico"><I /></span>
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </section>

      {/* About: stats + regions */}
      <section className="section about" id="about" style={{ marginTop: 64 }}>
        <div className="wrap">
          <div className="sec-center">
            <Reveal className="eyebrow">About Financial Youth Club</Reveal>
            <Reveal as="h2" delay={60}>{main}{sub ? <>, <span style={{ color: 'var(--sky-2)' }}>{sub}</span></> : null}</Reveal>
            {h.aboutLead && <Reveal as="p" delay={120}>{h.aboutLead}</Reveal>}
          </div>
          <div className="stat6">
            {h.stats.map((s, i) => (
              <Reveal className="sbox" key={i} delay={i * 60}>
                <div className="v"><Counter value={s.value} /></div>
                <div className="l">{s.label}</div>
              </Reveal>
            ))}
          </div>
          <div className="regions">
            {(h.regions || []).map((r, i) => (
              <Reveal key={i} delay={i * 80} className="region" style={{ backgroundImage: `url(${r.image})` }}>
                <div className="top"><span className="chip">{r.chip}</span><Link to="/impact" className="lm">Learn More →</Link></div>
                <h3>{r.title}</h3>
                <p>{r.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Tab panel */}
      <section className="section">
        <div className="wrap">
          <Reveal className="tabbox">
            <div className="tabs" role="tablist">
              {['Who We Are & Ecosystem', 'Media & Strategic Alliances'].map((x, i) => (
                <button key={x} role="tab" aria-selected={tab === i} className={tab === i ? 'on' : ''} onClick={() => setTab(i)}>{x}</button>
              ))}
            </div>
            {tab === 0 ? (
              <div className="tabpane" key="a">
                <div>
                  <div className="kicker">Who We Are</div>
                  <h3 className="big mt0" style={{ marginTop: 8 }}>{h.welcomeTitle}</h3>
                  <p style={{ color: 'var(--text)', fontWeight: 600 }}>{h.whoWeAreLead}</p>
                  <p>{h.whoWeAre}</p>
                  {h.whoWeAreTag && <p style={{ color: 'var(--navy)', fontWeight: 800 }}>{h.whoWeAreTag}</p>}
                  <Link to="/team" className="btn sky caps mt2">Read our full story <Arrow /></Link>
                </div>
                <div className="card">
                  <div className="kicker">Our Ecosystem</div>
                  <h3 style={{ fontSize: '1.3rem', marginTop: 8 }}>{h.ecosystemTitle}</h3>
                  <p className="muted" style={{ fontSize: '.94rem' }}>{h.ecosystem}</p>
                  <ul className="checks">{(h.ecosystemPoints || []).map((x, i) => <li key={i}>{x}</li>)}</ul>
                  <Link to="/programs" className="textlink">Visit Programs to learn more →</Link>
                </div>
              </div>
            ) : (
              <div className="tabpane" key="b">
                <div>
                  <div className="kicker">Featured Podcasts & Partnerships</div>
                  <h3 className="big" style={{ marginTop: 8 }}>Global Media & Strategic Alliances</h3>
                  <p>{h.mediaLead || c.founder.featuresIntro}</p>
                  <div className="media-list">
                    {c.founder.features.map((f, i) => {
                      const inner = <><span className="ico"><Icon.mic /></span><span><b>{f.name}</b><small>{f.description}</small></span></>
                      return f.url ? <a key={i} href={f.url} target="_blank" rel="noopener noreferrer">{inner}</a> : <div key={i}>{inner}</div>
                    })}
                  </div>
                </div>
                <div className="card">
                  <div className="kicker">Mentor Network</div>
                  <h3 style={{ fontSize: '1.3rem', marginTop: 8 }}>Global Institution Partners</h3>
                  <p className="muted" style={{ fontSize: '.94rem' }}>Our mentors and speakers represent leading banks, consultancies and universities worldwide.</p>
                  <div className="ilist">{(h.institutions || []).map(x => <span key={x}>{x}</span>)}</div>
                </div>
              </div>
            )}
          </Reveal>
        </div>
      </section>

      {/* Mission & aims */}
      <section className="section about" id="mission">
        <div className="wrap">
          <div className="sec-center">
            <Reveal className="eyebrow">Our Vision</Reveal>
            <Reveal as="h2" delay={60}>Our Mission & Core Aims</Reveal>
          </div>
          <div className="split" style={{ alignItems: 'stretch' }}>
            <Reveal variant="scale">
              <div className="mission-card">
                <div className="kicker" style={{ color: 'var(--sky)' }}>Our Mission</div>
                <blockquote style={{ marginTop: 14 }}>{h.mission}</blockquote>
                {c.gallery[19] && <div className="frame mt2"><img src={c.gallery[19].src} alt="" loading="lazy" /></div>}
              </div>
            </Reveal>
            <div className="aimgrid">
              {h.aims.map((a, i) => (
                <Reveal className="aimc" key={i} delay={i * 70}>
                  <span className="n">0{i + 1}</span>
                  <div><h3>{a.title}</h3><p>{a.text}</p></div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Social impact & SDGs */}
      <section className="section tight">
        <div className="wrap">
          <Reveal className="impact-band" variant="scale">
            <div>
              <div className="eyebrow">Social Impact</div>
              <h2>{h.impactTitle}</h2>
              <div className="sdg mt2">
                <span><b style={{ background: '#c5192d' }}>4</b> Quality Education</span>
                <span><b style={{ background: '#dd1367' }}>10</b> Reduced Inequalities</span>
              </div>
            </div>
            <p className="mb0" style={{ fontSize: '1.05rem', lineHeight: 1.7 }}>{h.impact}</p>
          </Reveal>
        </div>
      </section>

      {/* Partner marquee */}
      <section className="section tight">
        <div className="wrap sec-center" style={{ marginBottom: 28 }}>
          <Reveal className="eyebrow">Strategic Alliances</Reveal>
          <Reveal as="h2" delay={60}>International Collaborators & Partner Organizations</Reveal>
        </div>
        <div className="marquee">
          <div className="marquee-track">
            {[...c.partners, ...c.partners].map((p, i) => (
              <span className="lchip" key={i}><Logo name={short(p.name)} logo={p.logo} /><span><b>{short(p.name)}</b><small>{p.tag || p.category}</small></span></span>
            ))}
          </div>
        </div>
        <div className="wrap center mt2"><Link to="/partners" className="textlink">See all {c.partners.length} partners →</Link></div>
      </section>

      {/* In partnership with */}
      <section className="section tight" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <Reveal className="inpart">
            <div className="hd">
              <div className="kicker">In Partnership With</div>
              <h3>Strategic Partners & Alliances</h3>
            </div>
            <div className="pgrid">
              <div className="vx">
                <div className="hdr">
                  <span className="mk">V</span>
                  <div><span className="tag">Lead Tech Partner</span><h4>{t.name}</h4></div>
                </div>
                <span className="lead-by">Led by {umar?.name || 'Umar Zafar'} (Lead Developer)</span>
                <p>{t.description}</p>
                <Ext href={t.url} className="btn sky sm">Visit Instagram ↗</Ext>
              </div>
              <div className="grid" style={{ gap: 20 }}>
                {(h.alliances || []).map((a, i) => (
                  <div className="ally" key={i}>
                    <span className="tag" style={{ alignSelf: 'flex-start' }}>{a.role}</span>
                    <h4>{a.name}</h4>
                    <p>{a.text}</p>
                    {a.url && <Ext href={a.url} className="textlink">Visit site ↗</Ext>}
                  </div>
                ))}
                <div className="ally" style={{ background: '#fff' }}>
                  <span className="tag" style={{ alignSelf: 'flex-start' }}>Global Partner Network</span>
                  <h4>{c.partners.length} Partner Organizations</h4>
                  <p>Finance & wealth-building initiatives, research & academic partners, and media & community organisations across the world.</p>
                  <Link to="/partners" className="textlink">View all partners →</Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Journey */}
      <section className="section about">
        <div className="wrap">
          <div className="sec-center">
            <Reveal className="eyebrow">Our Journey</Reveal>
            <Reveal as="h2" delay={60}>Work History & Impact Milestones</Reveal>
            {h.journeyLead && <Reveal as="p" delay={120}>{h.journeyLead}</Reveal>}
          </div>
          <div className="journey">
            {(h.milestones || []).map((m, i) => (
              <Reveal className="mile" key={i} delay={(i % 2) * 80}>
                <span className="y">{m.year}</span>
                <div><h3>{m.title}</h3><p>{m.text}</p></div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
