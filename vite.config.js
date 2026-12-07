import { resolve } from 'path';
import { defineConfig } from 'vite';
import fs from 'fs';
import path from 'path';

export default defineConfig({
  build: {
    assetsInlineLimit: 0,
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        category: resolve(__dirname, 'category.html'),
        experience: resolve(__dirname, 'experience.html'),
        product: resolve(__dirname, 'product.html'),
        visit: resolve(__dirname, 'visit.html'),
        connect: resolve(__dirname, 'connect.html'),
      },
    },
  },
  plugins: [
    {
      name: 'copy-static-site-assets',
      closeBundle() {
        const dist = resolve(__dirname, 'dist');
        if (!fs.existsSync(dist)) return;

        // Post-process built HTML pages after Vite finalizes assets:
        // 1. Remove redundant Vite-injected render-blocking CSS duplicates when non-blocking media="print" CSS is already present.
        // 2. Sync <link rel="preload" as="image" imagesrcset="..."> with hashed <source type="image/avif" srcset="...">.
        const htmlFiles = fs.readdirSync(dist).filter((f) => f.endsWith('.html'));
        for (const file of htmlFiles) {
          const fp = resolve(dist, file);
          let out = fs.readFileSync(fp, 'utf8');

          const asyncCssRe = /<link\s+[^>]*href="([^"]*\.min[^"]*\.css[^"]*)"[^>]*media="print"[^>]*>/gi;
          const asyncHrefs = [...out.matchAll(asyncCssRe)].map((m) => m[1]);
          if (asyncHrefs.length > 0) {
            out = out.replace(/[ \t]*<link\s+rel="stylesheet"\s+crossorigin\s+href="\/assets\/[^"]+\.css">\r?\n?/gi, '');
            let idx = 0;
            out = out.replace(/<noscript>\s*<\/noscript>/gi, () => {
              const href = asyncHrefs[idx++];
              return href ? `<noscript><link rel="stylesheet" href="${href}"></noscript>` : '';
            });
          }

          out = out.replace(/<link\b[^>]*\brel="preload"[^>]*\bas="image"[^>]*>/gi, (tag) => {
            const srcsetMatch = tag.match(/\bimagesrcset="([^"]+)"/i);
            if (!srcsetMatch) return tag;
            const firstCandidate = srcsetMatch[1].split(',')[0].trim().split(/\s+/)[0];
            const baseStem = path.basename(firstCandidate, '.avif').replace(/-\d+$/, '');
            const sourceRe = new RegExp(`<source\\s+type="image\\/avif"\\s+srcset="([^"]*${baseStem}[^"]*)"`, 'i');
            const match = out.match(sourceRe);
            if (!match) return tag;
            const hashedSrcset = match[1];
            const parts = hashedSrcset.split(',').map((s) => s.trim().split(/\s+/)[0]).filter(Boolean);
            const fallbackHref = parts[parts.length - 1] || '';
            let updated = tag.replace(/\bimagesrcset="[^"]+"/i, `imagesrcset="${hashedSrcset}"`);
            if (fallbackHref) {
              updated = updated.replace(/\bhref="[^"]+"/i, `href="${fallbackHref}"`);
            }
            return updated;
          });

          fs.writeFileSync(fp, out, 'utf8');
        }

        // Copy root scripts and metadata to dist
        const rootFilesToCopy = [
          'script.js',
          'script.min.js',
          'catalog-data.js',
          'catalog-data.min.js',
          'catalog-ui.js',
          'catalog-ui.min.js',
          'product-details.js',
          'product-details.min.js',
          'connect.js',
          'connect.min.js',
          'connect.css',
          'connect.min.css',
          'style.css',
          'style.min.css',
          'home.css',
          'home.min.css',
          'visit.css',
          'visit.min.css',
          'catalog.css',
          'catalog.min.css',
          'details.css',
          'details.min.css',
          'robots.txt',
          'sitemap.xml',
          'llms.txt',
          'llms-full.txt',
          'favicon.ico',
          'favicon.png',
          '_headers',
          '_redirects'
        ];

        for (const file of rootFilesToCopy) {
          const srcPath = resolve(__dirname, file);
          const destPath = resolve(dist, file);
          if (fs.existsSync(srcPath) && !fs.existsSync(destPath)) {
            fs.copyFileSync(srcPath, destPath);
          }
        }

        // Ensure assets folder in dist contains all original assets and responsive opt/ variants
        const assetsSrc = resolve(__dirname, 'assets');
        const assetsDest = resolve(dist, 'assets');
        if (fs.existsSync(assetsSrc)) {
          fs.cpSync(assetsSrc, assetsDest, { recursive: true, force: false });
        }

        // Copy experience folder to dist/experience
        const expSrc = resolve(__dirname, 'experience');
        const expDest = resolve(dist, 'experience');
        if (fs.existsSync(expSrc)) {
          fs.cpSync(expSrc, expDest, { recursive: true });
        }
      }
    }
  ]
});
