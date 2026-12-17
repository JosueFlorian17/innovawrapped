import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';
import { createSyncEngine } from './syncEngine.mjs';

const BASE_PREFIX = '/innovawrapped';

function innovaSyncPlugin(): Plugin {
  const syncEngine = createSyncEngine();

  const attachMiddleware = (middlewares: {
    use: (
      fn: (
        req: import('node:http').IncomingMessage,
        res: import('node:http').ServerResponse,
        next: () => void
      ) => void
    ) => void;
  }) => {
    middlewares.use((req, res, next) => {
      const rawUrl = req.url || '/';
      const urlPath = rawUrl.split('?')[0];

      if (urlPath.startsWith(`${BASE_PREFIX}/api/`)) {
        req.url = rawUrl.slice(BASE_PREFIX.length);
      }

      if (syncEngine.handleRequest(req, res)) {
        return;
      }
      next();
    });
  };

  return {
    name: 'innova-live-sync',
    configureServer(server) {
      attachMiddleware(server.middlewares);
    },
    configurePreviewServer(server) {
      attachMiddleware(server.middlewares);
    },
  };
}

export default defineConfig({
  base: '/innovawrapped/',
  plugins: [react(), innovaSyncPlugin()],
  server: {
    host: true,
  },
});
