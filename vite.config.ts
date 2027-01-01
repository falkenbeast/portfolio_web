import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

import { cloudflare } from "@cloudflare/vite-plugin";

// Portfolio lives at the root of https://falkenbeast.in/
// TrainTrack will be hosted separately at https://falkenbeast.in/traintrack
// Do not add catch-all routes or proxy rules that intercept /traintrack.
export default defineConfig(({ isSsrBuild }) => ({
  base: '/',
  // Exclude @cloudflare/vite-plugin during the build-time SSR prerender pass so Vite
  // emits a Node-importable .prerender-tmp/entry-prerender.js bundle and does not
  // overwrite .wrangler/deploy/config.json to point at the temporary directory.
  plugins: isSsrBuild
    ? [react(), tailwindcss()]
    : [react(), tailwindcss(), cloudflare()],
  build: {
    target: 'es2020',
    sourcemap: false,
    rollupOptions: isSsrBuild
      ? undefined
      : {
          output: {
            manualChunks: {
              vendor: ['react', 'react-dom'],
              motion: ['framer-motion'],
              icons: ['lucide-react'],
            },
          },
        },
  },
  server: {
    port: 5173,
    strictPort: false,
  },
}));
