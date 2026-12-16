import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  base: '/innovawrapped/',
  plugins: [react()],
  server: {
    host: true,
  },
});
