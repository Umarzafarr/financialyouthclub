import crypto from 'node:crypto'

const secret = () => process.env.SESSION_SECRET || process.env.GITHUB_TOKEN || process.env.ADMIN_PASSWORD || 'fyc-admin'

export function sign(payload) {
  const body = Buffer.from(JSON.stringify(payload)).toString('base64url')
  const sig = crypto.createHmac('sha256', secret()).update(body).digest('base64url')
  return `${body}.${sig}`
}

export function verify(token) {
  if (!token || !secret()) return false
  const [body, sig] = String(token).split('.')
  if (!body || !sig) return false
  const expected = crypto.createHmac('sha256', secret()).update(body).digest('base64url')
  const a = Buffer.from(sig), b = Buffer.from(expected)
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return false
  try {
    const { exp } = JSON.parse(Buffer.from(body, 'base64url').toString())
    return Date.now() < exp
  } catch { return false }
}

export function bearer(req) {
  const h = req.headers.authorization || ''
  return h.startsWith('Bearer ') ? h.slice(7) : ''
}

export async function readJson(req) {
  if (req.body && typeof req.body === 'object') return req.body
  const chunks = []
  for await (const c of req) chunks.push(c)
  return JSON.parse(Buffer.concat(chunks).toString() || '{}')
}

const GH = 'https://api.github.com'
export async function commitFile(path, base64Content, message) {
  // Local development (npm run dev): save the file straight into the project folder.
  if (process.env.FYC_LOCAL === '1') {
    const fs = await import('node:fs')
    const p = await import('node:path')
    const full = p.join(process.env.FYC_ROOT || process.cwd(), path)
    fs.mkdirSync(p.dirname(full), { recursive: true })
    fs.writeFileSync(full, Buffer.from(base64Content, 'base64'))
    return { local: true }
  }
  const { GITHUB_TOKEN, GITHUB_REPO, GITHUB_BRANCH = 'main' } = process.env
  if (!GITHUB_TOKEN || !GITHUB_REPO) throw new Error('GITHUB_TOKEN and GITHUB_REPO must be set in Vercel environment variables.')
  const headers = { Authorization: `Bearer ${GITHUB_TOKEN}`, Accept: 'application/vnd.github+json', 'User-Agent': 'fyc-manager' }
  const url = `${GH}/repos/${GITHUB_REPO}/contents/${path}`
  let sha
  const cur = await fetch(`${url}?ref=${GITHUB_BRANCH}`, { headers })
  if (cur.ok) sha = (await cur.json()).sha
  const res = await fetch(url, {
    method: 'PUT',
    headers: { ...headers, 'Content-Type': 'application/json' },
    body: JSON.stringify({ message, content: base64Content, branch: GITHUB_BRANCH, sha }),
  })
  if (!res.ok) throw new Error(`GitHub error ${res.status}: ${await res.text()}`)
  return res.json()
}
