import { readFileSync } from 'node:fs';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const buildDate = new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

const escape = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

// Fill the page <title> and meta description from content/content.json.
const siteMeta = () => ({
  name: 'site-meta',
  transformIndexHtml(html) {
    const { site } = JSON.parse(readFileSync(new URL('./content/content.json', import.meta.url), 'utf8'));
    return html.replace('%SITE_TITLE%', escape(site.title)).replace('%SITE_DESCRIPTION%', escape(site.description));
  },
});

export default defineConfig({
  base: './',
  plugins: [react(), siteMeta()],
  define: { __LAST_UPDATED__: JSON.stringify(buildDate) },
});
