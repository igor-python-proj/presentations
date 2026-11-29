import fs from 'node:fs'
import http from 'node:http'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { ROOT } from './lib.mjs'

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.wasm': 'application/wasm',
  '.map': 'application/json; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
}

export function startServer({ port = 4173 } = {}) {
  const dist = path.join(ROOT, 'dist')

  const server = http.createServer((req, res) => {
    try {
      const url = new URL(req.url || '/', 'http://localhost')
      let pathname = decodeURIComponent(url.pathname)

      if (pathname.endsWith('/')) pathname += 'index.html'

      const file = path.normalize(path.join(dist, pathname))
      const relative = path.relative(dist, file)
      if (relative.startsWith('..') || path.isAbsolute(relative)) {
        res.writeHead(403).end('Forbidden')
        return
      }

      let target = file
      if (!fs.existsSync(target) || fs.statSync(target).isDirectory()) {
        target = path.join(file, 'index.html')
      }

      if (!fs.existsSync(target)) {
        res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' }).end('Not found')
        return
      }

      const ext = path.extname(target).toLowerCase()
      res.writeHead(200, {
        'content-type': MIME[ext] || 'application/octet-stream',
        'cache-control': 'no-store',
      })

      if (req.method === 'HEAD') {
        res.end()
        return
      }

      fs.createReadStream(target).pipe(res)
    } catch (error) {
      res.writeHead(500, { 'content-type': 'text/plain; charset=utf-8' }).end(String(error))
    }
  })

  return new Promise((resolve, reject) => {
    server.once('error', reject)
    server.listen(port, '127.0.0.1', () => {
      const actualPort = server.address().port
      resolve({
        server,
        port: actualPort,
        url: `http://127.0.0.1:${actualPort}/`,
      })
    })
  })
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const port = Number(process.env.PORT) || 4173
  const { url } = await startServer({ port })
  console.log(`Preview: ${url}`)
  console.log('Ctrl+C — остановить')
}
