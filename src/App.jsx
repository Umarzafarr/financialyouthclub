import { useEffect, useState, lazy, Suspense } from 'react'
import { Navigate, Routes, Route, NavLink, Link, useLocation } from 'react-router-dom'
import { useContent } from './content.jsx'
import { Icon } from './components/icons.jsx'
import Home from './pages/Home.jsx'
import Programs from './pages/Programs.jsx'
import ProgramDetail from './pages/ProgramDetail.jsx'
import Team from './pages/Team.jsx'
import Impact from './pages/Impact.jsx'
import Partners from './pages/Partners.jsx'
import Articles from './pages/Articles.jsx'
import Article from './pages/Article.jsx'
import Lectures from './pages/Lectures.jsx'
import NotFound from './pages/NotFound.jsx'

const Admin = lazy(() => import('./admin/Admin.jsx'))

const LINKS = [
  ['/programs', 'Programs'],
  ['/', 'About'],
  ['/team', 'Team & Network'],
  ['/impact', 'Impact'],
  ['/partners', 'Partners'],
  ['/articles', 'Articles'],
  ['/lectures', 'Lectures & Webinars'],
]

function Nav() {
  const c = useContent()
  const { pathname } = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40)
    on(); window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  useEffect(() => { setOpen(false) }, [pathname])
  useEffect(() => { document.body.style.overflow = open ? 'hidden' : '' }, [open])
  return (
    <>
      <nav className={`nav ${scrolled ? 'scrolled' : ''} ${open ? 'menu-open' : ''}`}>
        <div className="wrap nav-inner">
          <Link to="/" className="brand"><img src="/images/fyc-logo.png" alt="" /> Financial Youth Club</Link>
          <div className="nav-links">
            {LINKS.map(([to, label]) => <NavLink key={to} to={to} end={to === '/'}>{label}</NavLink>)}
          </div>
          <a className="btn sky caps desk" href={c.site.whatsapp} target="_blank" rel="noopener noreferrer">Join us</a>
          <button className={`burger ${open ? 'open' : ''}`} onClick={() => setOpen(o => !o)} aria-label="Menu"><span /><span /><span /></button>
        </div>
      </nav>
      <div className={`mobile-menu ${open ? 'open' : ''}`}>
        {LINKS.map(([to, label]) => <Link key={to} to={to}>{label}</Link>)}
        <a className="join" href={c.site.whatsapp} target="_blank" rel="noopener noreferrer">Join us →</a>
      </div>
    </>
  )
}

function Footer() {
  const c = useContent()
  const s = c.site
  const [mail, setMail] = useState('')
  const tracks = c.programsPage?.tracks || []
  const subscribe = e => {
    e.preventDefault()
    if (!mail) return
    location.href = `mailto:${s.email}?subject=${encodeURIComponent('Subscribe to FYC updates')}&body=${encodeURIComponent('Please add ' + mail + ' to the FYC mailing list.')}`
  }
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="news">
          <div>
            <h3>Stay Connected with FYC</h3>
            <p>Receive global financial literacy updates, workshop schedules, and program announcements.</p>
          </div>
          <form onSubmit={subscribe}>
            <input type="email" required placeholder="Enter your email address" value={mail} onChange={e => setMail(e.target.value)} aria-label="Email address" />
            <button className="btn sky" type="submit">Subscribe</button>
          </form>
        </div>
        <div className="foot-grid">
          <div>
            <Link to="/" className="brand"><img src="/images/fyc-logo.png" alt="" /> Financial Youth Club</Link>
            <p className="mt2" style={{ maxWidth: '40ch' }}>A global hybrid non-profit working on closing the wealth gap for the next generation across 27 countries and 6 continents.</p>
            <div className="fsoc">
              {s.instagram && <a href={s.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><Icon.instagram /></a>}
              {s.linkedin && <a href={s.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Icon.linkedin /></a>}
              {s.youtube && <a href={s.youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube"><Icon.youtube /></a>}
            </div>
          </div>
          <div>
            <h4>Navigation</h4>
            {LINKS.map(([to, label]) => <Link key={to} to={to}>{label}</Link>)}
          </div>
          <div>
            <h4>Key Initiatives</h4>
            {tracks.map(t => <Link key={t.id} to={`/programs#${t.id}`}>{t.filter}</Link>)}
          </div>
          <div>
            <h4>Global Contact & Community</h4>
            <a href={`mailto:${s.email}`}>{s.email}</a>
            {s.linktree && <a href={s.linktree} target="_blank" rel="noopener noreferrer">{s.linktree.replace(/^https?:\/\/(www\.)?/, '')}</a>}
            {s.whatsapp && <a href={s.whatsapp} target="_blank" rel="noopener noreferrer">Join WhatsApp Community ↗</a>}
            {s.discord && <a href={s.discord} target="_blank" rel="noopener noreferrer">Discord Server ↗</a>}
            {s.location && <p className="mt2 mb0" style={{ fontSize: '.85rem' }}>{s.location}</p>}
          </div>
        </div>
        <div className="foot-bottom">
          <span>© {new Date().getFullYear()} Financial Youth Club (FYC). All rights reserved.</span>
          <a className="eng" href={c.techPartner.url} target="_blank" rel="noopener noreferrer">Engineered by <b>{c.techPartner.name.toUpperCase()}</b> (Lead Dev: Umar Zafar) ↗</a>
          <span><Link to="/admin">Admin Portal</Link></span>
        </div>
      </div>
    </footer>
  )
}

export default function App() {
  const c = useContent()
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  if (!c) return <div className="loading"><img src="/images/fyc-logo.png" alt="Loading" /></div>
  if (pathname.startsWith('/admin')) return <Suspense fallback={<div className="loading" />}><Admin /></Suspense>
  return (
    <>
      <Nav />
      <main key={pathname} className="page-enter">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<Home />} />
          <Route path="/programs" element={<Programs />} />
          <Route path="/programs/:slug" element={<ProgramDetail />} />
          <Route path="/team" element={<Team />} />
          <Route path="/impact" element={<Impact />} />
          <Route path="/partners" element={<Partners />} />
          <Route path="/articles" element={<Articles />} />
          <Route path="/articles/:slug" element={<Article />} />
          <Route path="/lectures" element={<Lectures />} />
          {/* old website addresses keep working */}
          <Route path="/blog" element={<Navigate to="/articles" replace />} />
          <Route path="/blog/*" element={<Navigate to="/articles" replace />} />
          <Route path="/webinars" element={<Navigate to="/lectures" replace />} />
          <Route path="/founders" element={<Navigate to="/team" replace />} />
          <Route path="/collaborations" element={<Navigate to="/partners" replace />} />
          <Route path="/activities" element={<Navigate to="/partners" replace />} />
          <Route path="/financial-literacy" element={<Navigate to="/impact" replace />} />
          <Route path="/admin/login" element={<Navigate to="/admin" replace />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
