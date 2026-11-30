import { resolve } from 'node:path';
import { vanillaExtractPlugin } from '@vanilla-extract/vite-plugin';
import { defineConfig } from 'vite';
import wasm from 'vite-plugin-wasm';
export default defineConfig({
  base: './',
  define: {
    'import.meta.env.PLAYGROUND_SERVER': JSON.stringify('http://localhost:8787'),
    'import.meta.env.PLAYGROUND_WS': JSON.stringify('ws://localhost:8787'),
  },
  plugins: [wasm(), vanillaExtractPlugin()],
  esbuild: { target: 'es2022' },
  resolve: { extensions: ['.ts', '.js'], alias: { 'react/jsx-runtime': resolve(__dirname, 'jsx-stub.js') } },
  build: { target: 'es2022', sourcemap: false, outDir: 'dist-capture',
    rollupOptions: { input: { main: resolve(__dirname, 'index.html') } } },
});
