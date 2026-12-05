// Vite builds the static site from src/ into dist/ (upload the contents of
// dist/ to InfinityFree htdocs). Relative base keeps every URL relative.
import { defineConfig } from 'vite';

export default defineConfig({
  root: 'src',
  base: './',
  // Files in src/public/ are copied unchanged (licence texts for the font and Three.js).
  publicDir: 'public',
  build: {
    outDir: '../dist',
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
