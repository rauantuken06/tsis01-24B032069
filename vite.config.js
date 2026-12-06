// Vite builds the static site from the editable source in app/ into src/,
// which is the production output required by the TSIS Submission Guide to
// be the exact website uploaded to InfinityFree htdocs. Relative base keeps
// every URL relative, so the result works from any subfolder too.
import { defineConfig } from 'vite';

export default defineConfig({
  root: 'app',
  base: './',
  // Files in app/public/ are copied unchanged (licence texts for the font and Three.js).
  publicDir: 'public',
  build: {
    outDir: '../src',
    emptyOutDir: true,
    target: 'es2020',
    // Every asset becomes its own hashed file (no data: URLs), so the
    // Network tab shows the real size of each request.
    assetsInlineLimit: 0,
    reportCompressedSize: true,
    // The Three.js chunk (about 590 KB minified, 150 KB gzip) is intentionally
    // one lazy chunk, loaded only near the subjects section.
    chunkSizeWarningLimit: 700,
  },
  server: { host: '127.0.0.1', port: 5173, strictPort: true },
  preview: { host: '127.0.0.1', port: 4173, strictPort: true },
});
