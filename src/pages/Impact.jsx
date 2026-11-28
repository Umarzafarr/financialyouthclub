import { useState } from 'react'
import { useContent } from '../content.jsx'
import { Reveal, PageHero, Counter, Ext } from '../components/ui.jsx'
import { Icon } from '../components/icons.jsx'

const Bold = ({ text }) => {
  const m = /^([^:]{2,60}):\s(.*)$/.exec(text)
  return m ? <><b>{m[1]}:</b> {m[2]}</> : text
}

export default function Impact() {
  const c = useContent()
  const ip = c.impactPage
  const [lb, setLb] = useState(null)
  return (
    <>
      <PageHero eyebrow={ip.eyebrow} title={ip.title} lead={ip.lead} />

      <section className="section" style={{ paddingTop: 24 }}>
        <div className="wrap">
          <div className="stat4">
            {ip.stats.map((s, i) => (
              <Reveal className="sbox" key={i} delay={i * 60}>
                <div className="v"><Counter value={s.value} /></div>
                <div className="l">{s.label}</div>
              </Reveal>
            ))}
          </div>

          <div className="two mt4">
            <Reveal className="icard">
              <span className="ico"><Icon.heart /></span>
              <h3>{ip.outreachTitle}</h3>
              <p>{ip.outreachText}</p>
              <ul className="checks">{ip.outreachPoints.map((x, i) => <li key={i}><Bold text={x} /></li>)}</ul>
              {ip.outreachResult && <div className="result">{ip.outreachResult}</div>}
            </Reveal>
            <Reveal className="icard" delay={100}>
              <span className="ico"><Icon.book /></span>
              <h3>{ip.accessTitle}</h3>
              <p>{ip.accessText}</p>
              {ip.accessItems.map((a, i) => <div className="subbox" key={i}><b>{a.title}</b><p>{a.text}</p></div>)}
              <div className="row">
                {c.site.whatsapp && <Ext href={c.site.whatsapp} className="btn sky caps">Join WhatsApp Community ↗</Ext>}
                {(ip.vaultUrl || c.site.linktree) && <Ext href={ip.vaultUrl || c.site.linktree} className="btn caps">Access Resource Vault ↗</Ext>}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section about">
        <div className="wrap">
          <div className="sec-center">
            <Reveal className="eyebrow">Onsite Media & Community Photos</Reveal>
            <Reveal as="h2" delay={60}>{ip.photosTitle}</Reveal>
            {ip.photosLead && <Reveal as="p" delay={120}>{ip.photosLead}</Reveal>}
          </div>
          <div className="grid g3">
            {ip.photos.map((p, i) => (
              <Reveal key={i} delay={(i % 3) * 70}>
                <div className="pcard">
                  <div className="im" onClick={() => setLb({ src: p.image, caption: p.title })}><img src={p.image} alt={p.title} loading="lazy" /></div>
                  <div className="bd">
                    <h3>{p.title}</h3>
                    {p.text && <p>{p.text}</p>}
                    {p.url && <Ext href={p.url} className="ig">View on Instagram ↗</Ext>}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {c.gallery?.length > 0 && (
        <section className="section">
          <div className="wrap">
            <div className="sec-center">
              <Reveal className="eyebrow">Gallery</Reveal>
              <Reveal as="h2" delay={60}>More from our outreach</Reveal>
            </div>
            <div className="gallery">
              {c.gallery.map((g, i) => (
                <Reveal as="figure" key={g.src} delay={(i % 3) * 80} onClick={() => setLb(g)}>
                  <img src={g.src} alt={g.caption} loading="lazy" />
                  <figcaption>{g.caption}</figcaption>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}
      {lb && <div className="lightbox" onClick={() => setLb(null)}><img src={lb.src} alt={lb.caption} /></div>}
    </>
  )
}
