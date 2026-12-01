import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';

// One self-contained HTML file: the app, React, AG Grid and AnyChart are all inlined into it.
// Open demo/index.html in a browser: no server, no install, no deploy.
export default defineConfig({
  plugins: [react(), viteSingleFile()],
  build: { outDir: 'demo', emptyOutDir: true, chunkSizeWarningLimit: 10000 },
});
