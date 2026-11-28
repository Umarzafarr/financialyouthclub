import { verify, bearer, readJson, commitFile } from './_auth.js'

export const config = { api: { bodyParser: { sizeLimit: '6mb' } } }

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' })
  if (!verify(bearer(req))) return res.status(401).json({ error: 'Session expired — please sign in again.' })
  try {
    const { name = 'image', dataUrl = '' } = await readJson(req)
    const m = /^data:image\/(png|jpe?g|webp|gif);base64,(.+)$/.exec(dataUrl)
    if (!m) return res.status(400).json({ error: 'Only PNG, JPG, WEBP or GIF images are supported.' })
    const ext = m[1] === 'jpeg' ? 'jpg' : m[1]
    const safe = String(name).toLowerCase().replace(/\.[a-z0-9]+$/, '').replace(/[^a-z0-9]+/g, '-').slice(0, 40) || 'image'
    const file = `${Date.now()}-${safe}.${ext}`
    await commitFile(`public/uploads/${file}`, m[2], `Upload ${file} from manager portal`)
    res.json({ path: `/uploads/${file}` })
  } catch (e) {
    res.status(500).json({ error: e.message })
  }
}
