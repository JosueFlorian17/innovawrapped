import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST_DIR = path.join(__dirname, 'dist');
const PORT = Number(process.env.PORT || 5173);

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.json': 'application/json',
};

let state = {
  phase: 'waiting',
  countdownEndAt: null,
  currentIndex: 0,
  palette: 'glass',
  masterId: null,
  grantVotes: { '2': 0, '4': 0, '6': 0, '9': 0 },
  toolsVotes: { python: 0, r: 0, sql: 0, cafe: 0 },
  toolsFirstVoteAt: null,
  toolsRevealed: false,
  celebrations: 0,
  updatedAt: Date.now(),
};

const clients = new Set();
let countdownTimer = null;

function broadcast() {
  state.updatedAt = Date.now();
  const payload = `data: ${JSON.stringify(state)}\n\n`;
  for (const res of clients) {
    try {
      res.write(payload);
    } catch {
      clients.delete(res);
    }
  }
}

const server = http.createServer((req, res) => {
  const urlPath = (req.url || '/').split('?')[0];

  if (urlPath === '/api/sync/stream' && req.method === 'GET') {
    res.writeHead(200, {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache, no-transform',
      Connection: 'keep-alive',
    });
    if (state.phase === 'countdown' && state.countdownEndAt && Date.now() >= state.countdownEndAt) {
      state.phase = 'playing';
      state.countdownEndAt = null;
    }
    res.write(`data: ${JSON.stringify(state)}\n\n`);
    clients.add(res);
    const keepAlive = setInterval(() => {
      try { res.write(': ping\n\n'); } catch { clearInterval(keepAlive); clients.delete(res); }
    }, 15000);
    req.on('close', () => {
      clearInterval(keepAlive);
      clients.delete(res);
    });
    return;
  }

  if (urlPath === '/api/sync/action' && req.method === 'POST') {
    let body = '';
    req.on('data', (c) => { body += c; });
    req.on('end', () => {
      let action = {};
      try { action = body ? JSON.parse(body) : {}; } catch {}
      const type = String(action.type || '');
      const clientId = typeof action.clientId === 'string' ? action.clientId : null;
      const isMaster = !state.masterId || (clientId !== null && state.masterId === clientId);

      if (type === 'START_COUNTDOWN' && state.phase === 'waiting' && clientId) {
        state.masterId = clientId;
        state.phase = 'countdown';
        state.countdownEndAt = Date.now() + 10000;
        state.currentIndex = 0;
        if (countdownTimer) clearTimeout(countdownTimer);
        countdownTimer = setTimeout(() => {
          if (state.phase === 'countdown') {
            state.phase = 'playing';
            state.countdownEndAt = null;
            broadcast();
          }
        }, 10050);
        broadcast();
      } else if (type === 'SET_SLIDE' && state.phase === 'playing' && isMaster && typeof action.index === 'number') {
        state.currentIndex = Math.max(0, Math.min(50, Math.floor(action.index)));
        broadcast();
      } else if (type === 'TOGGLE_PALETTE' && isMaster) {
        state.palette = state.palette === 'glass' ? 'sober' : 'glass';
        broadcast();
      } else if (type === 'CAST_GRANT_VOTE') {
        const opt = String(action.guess ?? '');
        if (opt in state.grantVotes) {
          state.grantVotes[opt] += 1;
          broadcast();
        }
      } else if (type === 'CAST_TOOL_VOTE') {
        const opt = String(action.optionId || '');
        if (!state.toolsRevealed && opt in state.toolsVotes) {
          if (state.toolsFirstVoteAt === null) state.toolsFirstVoteAt = Date.now();
          state.toolsVotes[opt] += 1;
          broadcast();
        }
      } else if (type === 'REVEAL_TOOLS' && isMaster && !state.toolsRevealed && state.toolsFirstVoteAt && Date.now() - state.toolsFirstVoteAt >= 5000) {
        state.toolsRevealed = true;
        broadcast();
      } else if (type === 'RESET_TOOLS' && isMaster) {
        state.toolsVotes = { python: 0, r: 0, sql: 0, cafe: 0 };
        state.toolsFirstVoteAt = null;
        state.toolsRevealed = false;
        broadcast();
      } else if (type === 'CAST_CELEBRATE') {
        state.celebrations += 1;
        broadcast();
      } else if (type === 'RESTART' && isMaster) {
        state.phase = 'playing';
        state.currentIndex = 0;
        state.grantVotes = { '2': 0, '4': 0, '6': 0, '9': 0 };
        state.toolsVotes = { python: 0, r: 0, sql: 0, cafe: 0 };
        state.toolsFirstVoteAt = null;
        state.toolsRevealed = false;
        state.celebrations = 0;
        broadcast();
      }

      res.setHeader('Content-Type', 'application/json');
      res.end(JSON.stringify(state));
    });
    return;
  }

  let filePath = path.join(DIST_DIR, urlPath === '/' ? 'index.html' : urlPath);
  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    filePath = path.join(DIST_DIR, 'index.html');
  }
  const ext = path.extname(filePath);
  res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
  fs.createReadStream(filePath).pipe(res);
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`InnovaWrap live server running on http://0.0.0.0:${PORT}`);
});
