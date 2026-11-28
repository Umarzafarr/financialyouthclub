import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'node:path'
import fs from 'node:fs'

// Runs the /api functions (login, publish, upload) during `npm run dev`,
// so the manager portal works on your own computer too.
// Locally, Publish saves straight into public/content.json and uploads into public/uploads.
function localApi() {
  return {
    name: 'fyc-local-api',
    configureServer(server) {
      process.env.FYC_LOCAL = '1'
      process.env.FYC_ROOT = server.config.root
      server.middlewares.use(async (req, res, next) => {
        const url = new URL(req.url, 'http://localhost')
        if (!url.pathname.startsWith('/api/')) return next()
        const file = path.join(server.config.root, url.pathname + '.js')
        if (!fs.existsSync(file)) { res.statusCode = 404; return res.end('Not found') }
        res.status = c => { res.statusCode = c; return res }
        res.json = o => { res.setHeader('Content-Type', 'application/json'); res.end(JSON.stringify(o)) }
        try {
          const mod = await server.ssrLoadModule(file)
          await mod.default(req, res)
        } catch (e) {
          res.statusCode = 500
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify({ error: e.message }))
        }
      })
    },
  }
}

export default defineConfig({ plugins: [react(), localApi()] })
