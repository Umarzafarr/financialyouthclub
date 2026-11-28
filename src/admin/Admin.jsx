import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useContent, useSetContent, PREVIEW_KEY } from '../content.jsx'
import { toHtml } from '../md.jsx'
import { SECTIONS } from './schema.js'
import './admin.css'

const DRAFT_KEY = 'fyc-admin-draft'
const TOKEN_KEY = 'fyc-admin-token'
const OFFLINE = '__offline__'
const local = {
  get: k => { try { return localStorage.getItem(k) } catch { return null } },
  set: (k, v) => { try { localStorage.setItem(k, v); return true } catch { return false } },
  del: k => { try { localStorage.removeItem(k) } catch {} },
}
const session = {
  get: () => { try { return sessionStorage.getItem(TOKEN_KEY) } catch { return null } },
  set: v => { try { sessionStorage.setItem(TOKEN_KEY, v) } catch {} },
  del: () => { try { sessionStorage.removeItem(TOKEN_KEY) } catch {} },
}

const getIn = (o, path) => path.reduce((a, k) => (a == null ? a : a[k]), o)
const setIn = (o, [k, ...rest], v) => {
  const copy = Array.isArray(o) ? [...o] : { ...o }
  copy[k] = rest.length ? setIn(o?.[k] ?? (typeof rest[0] === 'number' ? [] : {}), rest, v) : v
  return copy
}
const blank = fields => Object.fromEntries(fields.map(f => [f.key, f.type === 'lines' || f.type === 'list' ? [] : f.type === 'object' ? blank(f.fields) : f.type === 'number' ? 0 : '']))
const slug = s => String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

async function api(path, token, body) {
  const res = await fetch(path, { method: 'POST', headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) }, body: JSON.stringify(body) })
  let data = {}
  try { data = await res.json() } catch {}
  if (!res.ok) { const e = new Error(data.error || `Request failed (${res.status})`); e.status = res.status; throw e }
  return data
}

function downscale(file, max = 1600) {
  return new Promise((resolve, reject) => {
    const r = new FileReader()
    r.onerror = reject
    r.onload = () => {
      if (file.type === 'image/gif') return resolve(r.result)
      const img = new Image()
      img.onload = () => {
        const s = Math.min(1, max / Math.max(img.width, img.height))
        const c = document.createElement('canvas')
        c.width = Math.round(img.width * s); c.height = Math.round(img.height * s)
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height)
        resolve(c.toDataURL(file.type === 'image/png' ? 'image/png' : 'image/jpeg', 0.86))
      }
      img.onerror = reject
      img.src = r.result
    }
    r.readAsDataURL(file)
  })
}

/* ---------- Login ---------- */
function Login({ onIn }) {
  const [pw, setPw] = useState('')
  const [err, setErr] = useState('')
  const [busy, setBusy] = useState(false)
  const [noApi, setNoApi] = useState(false)
  const submit = async e => {
    e.preventDefault(); setBusy(true); setErr('')
    try { const { token } = await api('/api/login', null, { password: pw }); session.set(token); onIn(token) }
    catch (x) {
      if (x.status === 404 || x.status === 405 || /Unexpected|Failed to fetch/.test(x.message)) setNoApi(true)
      setErr(x.status === 404 ? 'The publishing API is not running here.' : x.message)
    } finally { setBusy(false) }
  }
  return (
    <div className="adm-login">
      <form onSubmit={submit} className="adm-login-card">
        <img src="/images/fyc-logo.png" alt="" />
        <h1>FYC Manager Portal</h1>
        <p>Sign in to edit the website.</p>
        <input type="password" placeholder="Password" value={pw} onChange={e => setPw(e.target.value)} autoFocus />
        {err && <div className="adm-err">{err}</div>}
        <button className="adm-btn primary" disabled={busy || !pw}>{busy ? 'Signing in…' : 'Sign in'}</button>
        {noApi && import.meta.env.DEV && (
          <button type="button" className="adm-btn" onClick={() => onIn(OFFLINE)}>Continue offline (edit & export only)</button>
        )}
        <Link to="/" className="adm-back">← Back to website</Link>
      </form>
    </div>
  )
}

/* ---------- Fields ---------- */
function ImageField({ value, onChange, token, previews, setPreviews }) {
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState('')
  const ref = useRef()
  const pick = async e => {
    const f = e.target.files?.[0]; e.target.value = ''
    if (!f) return
    setBusy(true); setErr('')
    try {
      const dataUrl = await downscale(f)
      if (token && token !== OFFLINE) {
        const { path } = await api('/api/upload', token, { name: f.name, dataUrl })
        setPreviews(p => ({ ...p, [path]: dataUrl }))
        onChange(path)
      } else {
        onChange(dataUrl)
      }
    } catch (x) { setErr(x.message) } finally { setBusy(false) }
  }
  const src = previews[value] || value
  return (
    <div className="adm-image">
      <div className="adm-thumb">{src ? <img src={src} alt="" /> : <span>No image</span>}</div>
      <div className="adm-image-side">
        <div className="row">
          <button type="button" className="adm-btn sm" onClick={() => ref.current.click()} disabled={busy}>{busy ? 'Uploading…' : value ? 'Replace' : 'Upload'}</button>
          {value && <button type="button" className="adm-btn sm ghost" onClick={() => onChange('')}>Remove</button>}
        </div>
        <input value={value?.startsWith('data:') ? '(uploaded locally)' : value || ''} onChange={e => onChange(e.target.value)} placeholder="/images/… or https://…" />
        {err && <div className="adm-err">{err}</div>}
        <input ref={ref} type="file" accept="image/*" hidden onChange={pick} />
      </div>
    </div>
  )
}

function MarkdownField({ value, onChange }) {
  const [tab, setTab] = useState('write')
  return (
    <div className="adm-md">
      <div className="adm-tabs">
        <button type="button" className={tab === 'write' ? 'on' : ''} onClick={() => setTab('write')}>Write</button>
        <button type="button" className={tab === 'preview' ? 'on' : ''} onClick={() => setTab('preview')}>Preview</button>
        <span className="adm-hint">## Heading · **bold** · *italic* · - bullet · [link](https://…)</span>
      </div>
      {tab === 'write'
        ? <textarea className="mono" rows={18} value={value || ''} onChange={e => onChange(e.target.value)} />
        : <div className="adm-preview prose" dangerouslySetInnerHTML={{ __html: toHtml(value || '') }} />}
    </div>
  )
}

function Field({ f, value, onChange, ctx }) {
  let input
  switch (f.type) {
    case 'textarea': input = <textarea rows={4} value={value || ''} onChange={e => onChange(e.target.value)} />; break
    case 'markdown': input = <MarkdownField value={value} onChange={onChange} />; break
    case 'lines': input = <textarea rows={Math.min(12, Math.max(3, (value || []).length + 1))} value={(value || []).join('\n')} onChange={e => onChange(e.target.value.split('\n'))} onBlur={e => onChange(e.target.value.split('\n').map(s => s.trim()).filter(Boolean))} />; break
    case 'image': input = <ImageField value={value} onChange={onChange} {...ctx} />; break
    case 'number': input = <input type="number" value={value ?? 0} onChange={e => onChange(Number(e.target.value))} />; break
    case 'select': input = <select value={value || ''} onChange={e => onChange(e.target.value)}>{f.options.map(o => <option key={o}>{o}</option>)}</select>; break
    case 'list': return <div className="adm-field wide"><label>{f.label}</label><ListEditor fields={f.fields} items={value || []} onChange={onChange} titleKey={f.titleKey} subKey={f.subKey} ctx={ctx} nested /></div>
    case 'object': return <div className="adm-field wide"><label>{f.label}</label><div className="adm-sub"><ObjectEditor fields={f.fields} value={value || {}} onChange={onChange} ctx={ctx} /></div></div>
    default: input = <input type={f.type === 'url' ? 'url' : 'text'} value={value || ''} onChange={e => onChange(e.target.value)} />
  }
  const wide = ['textarea', 'markdown', 'lines', 'image'].includes(f.type)
  return <div className={`adm-field ${wide ? 'wide' : ''}`}><label>{f.label}</label>{input}</div>
}

function ObjectEditor({ fields, value, onChange, ctx }) {
  return <div className="adm-form">{fields.map(f => <Field key={f.key} f={f} value={value?.[f.key]} ctx={ctx} onChange={v => onChange({ ...value, [f.key]: v })} />)}</div>
}

function ListEditor({ fields, items, onChange, titleKey, subKey, thumbKey, ctx, nested }) {
  const [open, setOpen] = useState(null)
  const [q, setQ] = useState('')
  const move = (i, d) => { const j = i + d; if (j < 0 || j >= items.length) return; const n = [...items]; [n[i], n[j]] = [n[j], n[i]]; onChange(n); setOpen(open === i ? j : open === j ? i : open) }
  const del = i => { if (!confirm(`Delete "${items[i]?.[titleKey] || 'this item'}"? You can still discard changes before publishing.`)) return; onChange(items.filter((_, k) => k !== i)); setOpen(null) }
  const dup = i => { const n = [...items]; const c = structuredClone(items[i]); if ('id' in c) c.id = c.id + '-copy'; if ('slug' in c) c.slug = c.slug + '-copy'; n.splice(i + 1, 0, c); onChange(n); setOpen(i + 1) }
  const add = () => {
    const item = blank(fields)
    if (fields.some(f => f.key === 'id') || items[0]?.id !== undefined) item.id = `item-${Date.now()}`
    onChange([...items, item]); setOpen(items.length)
  }
  const shown = items.map((it, i) => [it, i]).filter(([it]) => !q || JSON.stringify(it).toLowerCase().includes(q.toLowerCase()))
  return (
    <div className={`adm-list ${nested ? 'nested' : ''}`}>
      {!nested && items.length > 6 && <input className="adm-search" placeholder={`Search ${items.length} items…`} value={q} onChange={e => setQ(e.target.value)} />}
      {shown.map(([it, i]) => {
        const thumb = thumbKey ? it[thumbKey] : it.photo || it.cover
        return (
          <div key={i} className={`adm-item ${open === i ? 'open' : ''}`}>
            <div className="adm-item-head" onClick={() => setOpen(open === i ? null : i)}>
              {!nested && <div className="adm-mini">{thumb ? <img src={ctx.previews[thumb] || thumb} alt="" /> : <span>{String(it[titleKey] || '?').slice(0, 1)}</span>}</div>}
              <div className="adm-item-t">
                <b>{it[titleKey] || <em>Untitled</em>}</b>
                {subKey && it[subKey] && <small>{String(it[subKey]).slice(0, 90)}</small>}
              </div>
              <div className="adm-item-actions" onClick={e => e.stopPropagation()}>
                <button type="button" title="Move up" onClick={() => move(i, -1)} disabled={i === 0}>↑</button>
                <button type="button" title="Move down" onClick={() => move(i, 1)} disabled={i === items.length - 1}>↓</button>
                <button type="button" title="Duplicate" onClick={() => dup(i)}>⧉</button>
                <button type="button" title="Delete" className="danger" onClick={() => del(i)}>✕</button>
              </div>
              <span className="adm-chev">{open === i ? '−' : '+'}</span>
            </div>
            {open === i && (
              <div className="adm-item-body">
                <ObjectEditor fields={fields} value={it} ctx={ctx} onChange={v => {
                  const n = [...items]
                  if ('slug' in v && !items[i].slug && v.title && !v.slug) v = { ...v, slug: slug(v.title) }
                  n[i] = v; onChange(n)
                }} />
              </div>
            )}
          </div>
        )
      })}
      <button type="button" className="adm-btn add" onClick={add}>+ Add {nested ? 'item' : 'new'}</button>
    </div>
  )
}

/* ---------- Main ---------- */
export default function Admin() {
  const live = useContent()
  const setLive = useSetContent()
  const [token, setToken] = useState(() => session.get())
  const [draft, setDraft] = useState(() => { const d = local.get(DRAFT_KEY); try { return d ? JSON.parse(d) : null } catch { return null } })
  const [sec, setSec] = useState('home')
  const [status, setStatus] = useState(null)
  const [previews, setPreviews] = useState({})
  const [menu, setMenu] = useState(false)
  const content = draft || live
  const dirty = useMemo(() => draft && JSON.stringify(draft) !== JSON.stringify(live), [draft, live])

  useEffect(() => { document.title = 'Manager Portal · FYC' }, [])
  useEffect(() => {
    if (!draft) return
    if (!local.set(DRAFT_KEY, JSON.stringify(draft))) setStatus({ type: 'warn', msg: 'Draft is too large to autosave in this browser (likely an image stored locally). Publish or export to keep it.' })
  }, [draft])
  useEffect(() => {
    const h = e => { if (dirty) { e.preventDefault(); e.returnValue = '' } }
    window.addEventListener('beforeunload', h); return () => window.removeEventListener('beforeunload', h)
  }, [dirty])

  if (!token) return <Login onIn={setToken} />

  const S = SECTIONS.find(s => s.id === sec)
  const value = getIn(content, S.path)
  const update = v => setDraft(setIn(content, S.path, v))
  const ctx = { token, previews, setPreviews }

  const publish = async () => {
    if (token === OFFLINE) { setStatus({ type: 'warn', msg: 'Offline mode cannot publish. Use Export JSON and replace public/content.json.' }); return }
    if (!confirm('Publish these changes to the live website? The site redeploys automatically (about 1 minute).')) return
    setStatus({ type: 'busy', msg: 'Publishing…' })
    try {
      await api('/api/publish', token, { content })
      setLive(content); setDraft(null); local.del(DRAFT_KEY)
      setStatus({ type: 'ok', msg: 'Published. The live site will update in about a minute.' })
    } catch (x) {
      if (x.status === 401) { session.del(); setToken(null) }
      setStatus({ type: 'err', msg: x.message })
    }
  }
  const discard = () => { if (confirm('Discard all unpublished changes?')) { setDraft(null); local.del(DRAFT_KEY); setStatus(null) } }
  const preview = () => {
    if (!local.set(PREVIEW_KEY, JSON.stringify(content))) { setStatus({ type: 'warn', msg: 'Preview unavailable: draft too large for browser storage.' }); return }
    window.open('/?preview', '_blank')
  }
  const exportJson = () => {
    const a = document.createElement('a')
    a.href = URL.createObjectURL(new Blob([JSON.stringify(content, null, 1)], { type: 'application/json' }))
    a.download = 'content.json'; a.click()
  }
  const importJson = e => {
    const f = e.target.files?.[0]; e.target.value = ''
    if (!f) return
    f.text().then(t => { const j = JSON.parse(t); if (!j.site) throw new Error('Not an FYC content file'); setDraft(j); setStatus({ type: 'ok', msg: 'Imported. Review, then publish.' }) })
      .catch(x => setStatus({ type: 'err', msg: x.message }))
  }
  const signOut = () => { session.del(); setToken(null) }

  return (
    <div className="adm">
      <aside className={`adm-side ${menu ? 'open' : ''}`}>
        <div className="adm-brand"><img src="/images/fyc-logo.png" alt="" /><div><b>FYC Manager</b><small>{token === OFFLINE ? 'Offline mode' : 'Signed in'}</small></div></div>
        <nav>
          {SECTIONS.map(s => (
            <button key={s.id} className={sec === s.id ? 'on' : ''} onClick={() => { setSec(s.id); setMenu(false) }}>
              <span className="ic">{s.icon}</span>{s.label}
              {s.type === 'list' && <span className="ct">{(getIn(content, s.path) || []).length}</span>}
            </button>
          ))}
        </nav>
        <div className="adm-side-foot">
          <a href="/" target="_blank" rel="noreferrer">View live site ↗</a>
          <button onClick={signOut}>Sign out</button>
        </div>
      </aside>
      <div className="adm-main">
        <header className="adm-top">
          <button className="adm-menu" onClick={() => setMenu(m => !m)}>☰</button>
          <div className="adm-title"><h1>{S.label}</h1>{dirty ? <span className="pill warn">Unpublished changes</span> : <span className="pill">Up to date</span>}</div>
          <div className="adm-actions">
            <label className="adm-btn ghost sm">Import<input type="file" accept="application/json" hidden onChange={importJson} /></label>
            <button className="adm-btn ghost sm" onClick={exportJson}>Export</button>
            {dirty && <button className="adm-btn ghost sm" onClick={discard}>Discard</button>}
            <button className="adm-btn sm" onClick={preview}>Preview</button>
            <button className="adm-btn primary sm" onClick={publish} disabled={!dirty || status?.type === 'busy'}>Publish</button>
          </div>
        </header>
        {status && <div className={`adm-status ${status.type}`} onClick={() => status.type !== 'busy' && setStatus(null)}>{status.msg}</div>}
        <div className="adm-body">
          {S.help && <p className="adm-help">{S.help}</p>}
          {S.type === 'object'
            ? <ObjectEditor fields={S.fields} value={value} onChange={update} ctx={ctx} />
            : <ListEditor key={S.id} fields={S.fields} items={value || []} onChange={update} titleKey={S.titleKey} subKey={S.subKey} thumbKey={S.thumbKey} ctx={ctx} />}
        </div>
      </div>
    </div>
  )
}
