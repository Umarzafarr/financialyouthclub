import crypto from 'node:crypto'
import { sign, readJson } from './_auth.js'

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' })
  const pass = process.env.ADMIN_PASSWORD || 'admin'
  const { password = '' } = await readJson(req)
  const a = crypto.createHash('sha256').update(String(password)).digest()
  const b = crypto.createHash('sha256').update(pass).digest()
  if (!crypto.timingSafeEqual(a, b)) {
    await new Promise(r => setTimeout(r, 600))
    return res.status(401).json({ error: 'Incorrect password' })
  }
  res.json({ token: sign({ exp: Date.now() + 1000 * 60 * 60 * 8 }) })
}
