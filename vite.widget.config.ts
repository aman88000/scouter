// Builds the <fighter-card> widget into one script file: dist-widget/fighter-card.js
import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [vue()],
  // The host page has no "process", so fill this value in while building.
  define: { 'process.env.NODE_ENV': JSON.stringify('production') },
  build: {
    outDir: 'dist-widget',
    lib: {
      entry: 'src/widget/index.ts',
      formats: ['iife'], // works with a normal <script> tag
      name: 'FighterCard',
      fileName: () => 'fighter-card.js',
    },
  },
})
