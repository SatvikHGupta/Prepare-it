import { defineConfig, runnerImport } from 'vite';
import { copyFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const src = fileURLToPath(new URL('./src', import.meta.url));
const alias = { '@': src, 'next/link': `${src}/spa/link.jsx`, 'next/navigation': `${src}/spa/navigation.js` };

// writes the theme files and icons that Next used to serve
const assets = {
  name: 'prepit-assets',
  async buildStart() {
    const { module } = await runnerImport(`${src}/theme/css.js`, { configFile: false, resolve: { alias } });
    mkdirSync('public', { recursive: true });
    writeFileSync('public/theme.css', module.THEME_CSS);
    writeFileSync('public/theme-init.js', module.THEME_INIT);
    for (const f of ['favicon.ico', 'icon.png', 'apple-icon.png', 'opengraph-image.png']) copyFileSync(`src/app/${f}`, `public/${f}`);
  },
};

export default defineConfig({
  plugins: [assets],
  resolve: { alias },
  oxc: { jsx: { runtime: 'automatic' } },
  define: {
    'process.env.NEXT_PUBLIC_SITE_URL': JSON.stringify('https://prepare-it.prept.workers.dev'),
    'process.env.NEXT_PUBLIC_CONTACT_EMAIL': 'undefined',
  },
});
