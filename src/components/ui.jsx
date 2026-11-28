import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'

export function useInView(opts = { threshold: 0.15, rootMargin: '0px 0px -60px 0px' }) {
  const ref = useRef(null)
  const [inView, set] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (!('IntersectionObserver' in window)) { set(true); return }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { set(true); io.disconnect() } }, opts)
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return [ref, inView]
}

export function Reveal({ as: Tag = 'div', delay = 0, variant = '', className = '', children, ...rest }) {
  const [ref, inView] = useInView()
  return (
    <Tag ref={ref} className={`reveal ${variant} ${inView ? 'in' : ''} ${className}`} style={{ '--d': `${delay}ms`, ...(rest.style || {}) }} {...rest}>
      {children}
    </Tag>
  )
}

export function Counter({ value }) {
  const [ref, inView] = useInView()
  const m = /^([^\d]*)([\d,.]+)(.*)$/.exec(String(value))
  const [shown, setShown] = useState(m ? m[1] + '0' + m[3] : value)
  useEffect(() => {
    if (!inView || !m) { if (!m) setShown(value); return }
    const target = parseFloat(m[2].replace(/,/g, ''))
    const hasComma = m[2].includes(',')
    if (isNaN(target)) { setShown(value); return }
    let raf, start
    const dur = 1600
    const step = t => {
      start ??= t
      const p = Math.min(1, (t - start) / dur)
      const eased = 1 - Math.pow(1 - p, 3)
      const n = Math.round(target * eased)
      setShown(m[1] + (hasComma ? n.toLocaleString('en-US') : n) + m[3])
      if (p < 1) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [inView, value])
  return <span ref={ref}>{shown}</span>
}

export function Stats({ items, light, cols }) {
  return (
    <Reveal className={`stats ${light ? 'light' : ''} ${cols ? 'c' + cols : ''}`}>
      {items.map((s, i) => (
        <div className="stat" key={i}>
          <div className="v"><Counter value={s.value} /></div>
          <div className="l">{s.label}</div>
        </div>
      ))}
    </Reveal>
  )
}

export function PageHero({ eyebrow, title, lead, crumbs, dark, children }) {
  return (
    <header className={`page-hero ${dark ? 'dark' : ''}`}>
      <div className="wrap">
        {crumbs && <div className="crumbs">{crumbs.map((c, i) => <span key={i}>{c.to ? <Link to={c.to}>{c.label}</Link> : c.label}{i < crumbs.length - 1 && ' / '}</span>)}</div>}
        {eyebrow && <div className="eyebrow">{eyebrow}</div>}
        <h1>{title}</h1>
        {lead && <p className="lead">{lead}</p>}
        {children}
      </div>
    </header>
  )
}

export const initials = n => n.replace(/,.*$/, '').split(/\s+/).filter(w => /^[A-Z]/.test(w)).slice(0, 2).map(w => w[0]).join('')

export function Ext({ href, children, className }) {
  if (!href) return null
  return <a href={href} target="_blank" rel="noopener noreferrer" className={className}>{children}</a>
}

export const Arrow = () => <span className="arr" aria-hidden>→</span>

export function Logo({ name, logo }) {
  const colors = ['#0A2647', '#2FA8D8', '#4F46E5', '#059669', '#EA580C', '#DB2777', '#7C3AED', '#0E7490']
  const i = [...name].reduce((a, ch) => a + ch.charCodeAt(0), 0) % colors.length
  const short = name.replace(/[^A-Za-z0-9 &.]/g, '').split(/\s+|&/).filter(Boolean).slice(0, 2).map(w => w[0]).join('').toUpperCase()
  return <span className="lg" style={{ background: logo ? '#fff' : colors[i] }}>{logo ? <img src={logo} alt="" loading="lazy" /> : short}</span>
}
