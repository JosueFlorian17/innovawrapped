import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createSyncEngine } from './syncEngine.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST_DIR = path.join(__dirname, 'dist');
const PORT = Number(process.env.PORT || 5173);
const BASE_PREFIX = '/innovawrapped';

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.avif': 'image/avif',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
  '.json': 'application/json; charset=utf-8',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.mp3': 'audio/mpeg',
  '.wav': 'audio/wav',
  '.ogg': 'audio/ogg',
  '.m4a': 'audio/mp4',
};

const syncEngine = createSyncEngine();

const server = http.createServer((req, res) => {
  const rawPath = (req.url || '/').split('?')[0];

  // Normalize optional /innovawrapped prefix for API endpoints too
  if (rawPath.startsWith(`${BASE_PREFIX}/api/`)) {
    req.url = rawPath.slice(BASE_PREFIX.length);
  }

  if (syncEngine.handleRequest(req, res)) {
    return;
  }

  let relPath = rawPath;
  if (relPath === BASE_PREFIX || relPath.startsWith(`${BASE_PREFIX}/`)) {
    relPath = relPath.slice(BASE_PREFIX.length) || '/';
  }

  const safeRel = relPath === '/' ? 'index.html' : relPath.replace(/^\/+/, '');
  let filePath = path.resolve(DIST_DIR, safeRel);

  if (!filePath.startsWith(DIST_DIR) || !fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    filePath = path.join(DIST_DIR, 'index.html');
  }

  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME[ext] || 'application/octet-stream';
  const stat = fs.statSync(filePath);
  const rangeHeader = req.headers.range;

  if (rangeHeader && /^bytes=\d*-\d*$/.test(rangeHeader)) {
    const [startStr, endStr] = rangeHeader.replace('bytes=', '').split('-');
    const start = startStr ? Math.min(Number(startStr), stat.size - 1) : 0;
    const end = endStr ? Math.min(Number(endStr), stat.size - 1) : stat.size - 1;
    if (start <= end) {
      res.writeHead(206, {
        'Content-Range': `bytes ${start}-${end}/${stat.size}`,
        'Accept-Ranges': 'bytes',
        'Content-Length': end - start + 1,
        'Content-Type': contentType,
      });
      fs.createReadStream(filePath, { start, end }).pipe(res);
      return;
    }
  }

  res.writeHead(200, {
    'Content-Type': contentType,
    'Content-Length': stat.size,
    'Accept-Ranges': 'bytes',
  });
  fs.createReadStream(filePath).pipe(res);
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`InnovaWrap live server running on http://localhost:${PORT}${BASE_PREFIX}/ (and http://localhost:${PORT}/)`);
});
