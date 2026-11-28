import { verify, bearer, readJson, commitFile } from './_auth.js'

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' })
  if (!verify(bearer(req))) return res.status(401).json({ error: 'Session expired — please sign in again.' })
  try {
    const { content } = await readJson(req)
    if (!content || typeof content !== 'object' || !content.site) return res.status(400).json({ error: 'Invalid content' })
    const json = JSON.stringify(content, null, 1)
    await commitFile('public/content.json', Buffer.from(json).toString('base64'), 'Update site content from manager portal')
    res.json({ ok: true })
  } catch (e) {
    res.status(500).json({ error: e.message })
  }
}
