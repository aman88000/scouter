import vue from '@vitejs/plugin-vue'
import { defineConfig, type Plugin } from 'vite'

// Content Security Policy: where the page is allowed to load things from.
const CSP = [
  "default-src 'self'",
  "img-src 'self' https://dragonball-api.com",
  "connect-src https://dragonball-api.com",
  "object-src 'none'",
  "base-uri 'none'",
  "form-action 'none'",
].join('; ')

// Added only to the built app. The dev server needs more freedom.
const contentSecurityPolicy: Plugin = {
  name: 'content-security-policy',
  apply: 'build',
  transformIndexHtml: () => [
    {
      tag: 'meta',
      attrs: { 'http-equiv': 'Content-Security-Policy', content: CSP },
      injectTo: 'head-prepend',
    },
  ],
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue(), contentSecurityPolicy],
})
