import { Reveal } from './ui.jsx'
export default function Features({ founder, dark }) {
  if (!founder.features?.length) return null
  return (
    <div className="mt4">
      <Reveal className="eyebrow">Keynote & media features</Reveal>
      {founder.featuresIntro && <Reveal as="p" className="muted" style={{ maxWidth: '60ch' }}>{founder.featuresIntro}</Reveal>}
      <div className="grid g4 mt2">
        {founder.features.map((f, i) => {
          const inner = <><h3 style={{ fontSize: '1.15rem', marginBottom: 6 }}>{f.name}</h3><p className="muted mb0" style={{ fontSize: '.9rem' }}>{f.description}</p></>
          return <Reveal key={i} delay={i * 70}>{f.url
            ? <a href={f.url} target="_blank" rel="noopener noreferrer" className="card" style={{ height: '100%', padding: 22 }}>{inner}</a>
            : <div className="card hover" style={{ height: '100%', padding: 22 }}>{inner}</div>}</Reveal>
        })}
      </div>
    </div>
  )
}
