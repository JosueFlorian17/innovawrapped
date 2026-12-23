export const PRESENTER_PASSWORD = process.env.PRESENTER_PASSWORD || 'campusx100pre';
const MAX_SLIDE_INDEX = 50;

function createInitialVotes() {
  return {
    grantVotes: { '8': 0, '15': 0, '25': 0, '40': 0 },
    toolsVotes: { python: 0, r: 0, sql: 0, cafe: 0 },
    toolsFirstVoteAt: null,
    toolsRevealed: false,
    celebrations: 0,
  };
}

const VALID_PALETTES = ['purple-glass', 'purple-sober', 'teal-glass', 'teal-sober'];

function normalizePalette(raw) {
  if (VALID_PALETTES.includes(raw)) return raw;
  if (raw === 'sober') return 'purple-sober';
  if (raw === 'glass') return 'purple-glass';
  return 'purple-glass';
}

export function createSyncEngine() {
  let state = {
    phase: 'waiting', // 'waiting' | 'countdown' | 'playing'
    countdownEndAt: null,
    currentIndex: 0,
    palette: 'purple-glass', // 'purple-glass' | 'purple-sober' | 'teal-glass' | 'teal-sober'
    masterId: null,
    connectedCount: 0,
    ...createInitialVotes(),
    updatedAt: Date.now(),
  };

  const clients = new Set();
  let countdownTimer = null;

  function reconcileCountdown() {
    if (state.phase === 'countdown' && state.countdownEndAt && Date.now() >= state.countdownEndAt) {
      state.phase = 'playing';
      state.countdownEndAt = null;
      if (countdownTimer) {
        clearTimeout(countdownTimer);
        countdownTimer = null;
      }
    }
  }

  function getSnapshot() {
    reconcileCountdown();
    return {
      ...state,
      connectedCount: clients.size,
      serverNow: Date.now(),
    };
  }

  function broadcast() {
    state.updatedAt = Date.now();
    const payload = `data: ${JSON.stringify(getSnapshot())}\n\n`;
    for (const res of clients) {
      try {
        res.write(payload);
      } catch {
        clients.delete(res);
      }
    }
  }

  function handleStream(req, res) {
    res.writeHead(200, {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache, no-transform',
      Connection: 'keep-alive',
      'X-Accel-Buffering': 'no',
    });

    clients.add(res);
    state.connectedCount = clients.size;
    res.write(`data: ${JSON.stringify(getSnapshot())}\n\n`);
    broadcast();

    const keepAlive = setInterval(() => {
      try {
        res.write(': ping\n\n');
      } catch {
        clearInterval(keepAlive);
        if (clients.delete(res)) {
          state.connectedCount = clients.size;
          broadcast();
        }
      }
    }, 15000);

    req.on('close', () => {
      clearInterval(keepAlive);
      if (clients.delete(res)) {
        state.connectedCount = clients.size;
        broadcast();
      }
    });
  }

  function handleStateGet(_req, res) {
    res.writeHead(200, {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    });
    res.end(JSON.stringify(getSnapshot()));
  }

  function handleAction(req, res) {
    let body = '';
    req.on('data', (chunk) => {
      body += chunk;
      if (body.length > 64 * 1024) {
        req.destroy();
      }
    });

    req.on('end', () => {
      let action = {};
      try {
        action = body ? JSON.parse(body) : {};
      } catch {
        res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify({ ok: false, error: 'JSON inválido' }));
        return;
      }

      reconcileCountdown();

      const type = String(action.type || '');
      const clientId = typeof action.clientId === 'string' && action.clientId.trim() ? action.clientId.trim() : null;
      const password = typeof action.password === 'string' ? action.password.trim() : '';
      const isMaster = clientId !== null && state.masterId !== null && state.masterId === clientId;

      if (type === 'START_NOW' || type === 'START_COUNTDOWN') {
        if (!clientId) {
          res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
          res.end(JSON.stringify({ ok: false, error: 'Falta identificador de cliente' }));
          return;
        }
        if (password !== PRESENTER_PASSWORD) {
          res.writeHead(403, { 'Content-Type': 'application/json; charset=utf-8' });
          res.end(JSON.stringify({ ok: false, error: 'Contraseña incorrecta' }));
          return;
        }

        if (countdownTimer) {
          clearTimeout(countdownTimer);
          countdownTimer = null;
        }

        state.masterId = clientId;
        state.currentIndex = 0;

        if (type === 'START_NOW') {
          state.phase = 'playing';
          state.countdownEndAt = null;
        } else {
          state.phase = 'countdown';
          state.countdownEndAt = Date.now() + 10000;
          countdownTimer = setTimeout(() => {
            if (state.phase === 'countdown') {
              state.phase = 'playing';
              state.countdownEndAt = null;
              countdownTimer = null;
              broadcast();
            }
          }, 10050);
        }

        broadcast();
      } else if (type === 'CLAIM_CONTROL') {
        if (!clientId) {
          res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
          res.end(JSON.stringify({ ok: false, error: 'Falta identificador de cliente' }));
          return;
        }
        if (password !== PRESENTER_PASSWORD) {
          res.writeHead(403, { 'Content-Type': 'application/json; charset=utf-8' });
          res.end(JSON.stringify({ ok: false, error: 'Contraseña incorrecta' }));
          return;
        }
        state.masterId = clientId;
        broadcast();
      } else if (type === 'SET_SLIDE') {
        if (state.phase === 'playing' && isMaster && typeof action.index === 'number') {
          state.currentIndex = Math.max(0, Math.min(MAX_SLIDE_INDEX, Math.floor(action.index)));
          broadcast();
        }
      } else if (type === 'TOGGLE_PALETTE') {
        const canToggle = isMaster || (state.phase === 'waiting' && state.masterId === null);
        if (canToggle) {
          const cur = normalizePalette(state.palette);
          const idx = VALID_PALETTES.indexOf(cur);
          state.palette = VALID_PALETTES[(idx + 1) % VALID_PALETTES.length];
          broadcast();
        }
      } else if (type === 'SET_PALETTE') {
        const canToggle = isMaster || (state.phase === 'waiting' && state.masterId === null);
        if (canToggle && typeof action.palette === 'string') {
          state.palette = normalizePalette(action.palette);
          broadcast();
        }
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
      } else if (type === 'REVEAL_TOOLS') {
        if (
          isMaster &&
          !state.toolsRevealed &&
          state.toolsFirstVoteAt !== null &&
          Date.now() - state.toolsFirstVoteAt >= 5000
        ) {
          state.toolsRevealed = true;
          broadcast();
        }
      } else if (type === 'RESET_TOOLS') {
        if (isMaster) {
          state.toolsVotes = { python: 0, r: 0, sql: 0, cafe: 0 };
          state.toolsFirstVoteAt = null;
          state.toolsRevealed = false;
          broadcast();
        }
      } else if (type === 'CAST_CELEBRATE') {
        state.celebrations += 1;
        broadcast();
      } else if (type === 'RESTART') {
        if (isMaster) {
          Object.assign(state, createInitialVotes());
          state.phase = 'playing';
          state.countdownEndAt = null;
          state.currentIndex = 0;
          broadcast();
        }
      } else if (type === 'RETURN_TO_START') {
        if (isMaster) {
          if (countdownTimer) {
            clearTimeout(countdownTimer);
            countdownTimer = null;
          }
          Object.assign(state, createInitialVotes());
          state.phase = 'waiting';
          state.countdownEndAt = null;
          state.currentIndex = 0;
          state.masterId = null;
          broadcast();
        }
      }

      res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ ok: true, state: getSnapshot() }));
    });
  }

  function handleRequest(req, res) {
    const urlPath = (req.url || '/').split('?')[0];
    if (urlPath === '/api/sync/stream' && req.method === 'GET') {
      handleStream(req, res);
      return true;
    }
    if (urlPath === '/api/sync/state' && req.method === 'GET') {
      handleStateGet(req, res);
      return true;
    }
    if (urlPath === '/api/sync/action' && req.method === 'POST') {
      handleAction(req, res);
      return true;
    }
    return false;
  }

  return {
    handleRequest,
    getSnapshot,
  };
}
