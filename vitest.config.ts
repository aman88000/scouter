// Settings for the tests.
import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  plugins: [vue()],
  test: {
    environment: 'jsdom', // a fake browser inside Node
    unstubGlobals: true, // put the real fetch back after each test
  },
})
