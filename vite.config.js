import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { defineConfig } from 'vite';

const villageDataHash = createHash('sha256')
  .update(readFileSync(new URL('./public/data/village.json', import.meta.url)))
  .digest('hex')
  .slice(0, 8);

export default defineConfig({
  base: './',
  define: {
    __VILLAGE_DATA_HASH__: JSON.stringify(villageDataHash),
  },
  build: {
    outDir: 'dist',
    assetsInlineLimit: 0,
  },
  server: {
    host: '127.0.0.1',
    port: 4173,
    strictPort: true,
  },
  preview: {
    host: '127.0.0.1',
    port: 4173,
    strictPort: true,
  },
});
