import { fileURLToPath } from 'node:url';
import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';

const GOOGLE_ANALYTICS_ID = 'G-K1CRQVKKLS';

const googleAnalyticsPlugin = (): Plugin => ({
  name: 'google-analytics',
  apply: 'build',
  transformIndexHtml: () => [
    {
      tag: 'script',
      attrs: { async: true, src: `https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ANALYTICS_ID}` },
      injectTo: 'head-prepend'
    },
    {
      tag: 'script',
      children: `
      window.dataLayer = window.dataLayer || [];

      function gtag() {
        dataLayer.push(arguments);
      }

      gtag('js', new Date());
      gtag('config', '${GOOGLE_ANALYTICS_ID}', { cookie_flags: 'SameSite=None;Secure' });
      gtag('event', 'referrer', {
        source: document.referrer ? document.referrer : 'none'
      });
    `,
      injectTo: 'head-prepend'
    }
  ]
});

export default defineConfig({
  plugins: [react(), googleAnalyticsPlugin()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  },
  server: {
    port: 8090,
    strictPort: true,
    open: true
  },
  build: {
    outDir: 'dist',
    target: 'es2019',
    sourcemap: false,
    assetsInlineLimit: 0
  }
});
