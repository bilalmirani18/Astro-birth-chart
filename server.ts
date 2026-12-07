import 'dotenv/config';
import express, { NextFunction, Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import {
  ALL_INDEXABLE_ROUTES,
  RouteSeoEntry,
  resolveRouteSeo,
} from './src/seo/routeMeta.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function getOrigin(req: Request): string {
  if (process.env.APP_URL) {
    return process.env.APP_URL.replace(/\/+$/, '');
  }
  const protoHeader = (req.headers['x-forwarded-proto'] as string | undefined)
    ?.split(',')[0]
    ?.trim();
  const proto = protoHeader || req.protocol || 'https';
  const host =
    (req.headers['x-forwarded-host'] as string | undefined)?.split(',')[0]?.trim() ||
    req.get('host') ||
    'localhost:3000';
  return `${proto}://${host}`;
}

function escapeHtmlAttr(val: string): string {
  return val
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeXml(val: string): string {
  return val
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function injectRouteSeoIntoHtml(html: string, seo: RouteSeoEntry, origin: string): string {
  const canonicalUrl = seo.path === '/' ? `${origin}/` : `${origin}${seo.path}`;
  const imageUrl = `${origin}/logo.svg`;
  const robotsContent = seo.noindex
    ? 'noindex, follow'
    : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';
  const googlebotContent = seo.noindex ? 'noindex, follow' : 'index, follow';

  const safeTitle = escapeHtmlAttr(seo.title);
  const safeDesc = escapeHtmlAttr(seo.description);
  const safeUrl = escapeHtmlAttr(canonicalUrl);
  const safeImg = escapeHtmlAttr(imageUrl);

  let out = html;
  out = out.replace(/<title>[\s\S]*?<\/title>/i, `<title>${safeTitle}</title>`);
  out = out.replace(
    /<meta\s+name="description"\s+content="[\s\S]*?"\s*\/?>/i,
    `<meta name="description" content="${safeDesc}" />`
  );
  out = out.replace(
    /<meta\s+name="robots"\s+content="[\s\S]*?"\s*\/?>/i,
    `<meta name="robots" content="${robotsContent}" />`
  );
  out = out.replace(
    /<meta\s+name="googlebot"\s+content="[\s\S]*?"\s*\/?>/i,
    `<meta name="googlebot" content="${googlebotContent}" />`
  );
  out = out.replace(/<link\s+rel="canonical"[^>]*\/?>/gi, '');
  out = out.replace(
    /<meta\s+property="og:title"\s+content="[\s\S]*?"\s*\/?>/i,
    `<meta property="og:title" content="${safeTitle}" />`
  );
  out = out.replace(
    /<meta\s+property="og:description"\s+content="[\s\S]*?"\s*\/?>/i,
    `<meta property="og:description" content="${safeDesc}" />`
  );
  out = out.replace(
    /<meta\s+property="og:image"\s+content="[\s\S]*?"\s*\/?>/i,
    `<meta property="og:image" content="${safeImg}" />`
  );
  out = out.replace(
    /<meta\s+name="twitter:title"\s+content="[\s\S]*?"\s*\/?>/i,
    `<meta name="twitter:title" content="${safeTitle}" />`
  );
  out = out.replace(
    /<meta\s+name="twitter:description"\s+content="[\s\S]*?"\s*\/?>/i,
    `<meta name="twitter:description" content="${safeDesc}" />`
  );
  out = out.replace(
    /<meta\s+name="twitter:image"\s+content="[\s\S]*?"\s*\/?>/i,
    `<meta name="twitter:image" content="${safeImg}" />`
  );

  const isToolApp =
    seo.path === '/' ||
    seo.path === '/birth-chart-calculator' ||
    seo.path === '/moon-sign-calculator' ||
    seo.path === '/rising-sign-calculator' ||
    seo.path === '/synastry-compatibility' ||
    seo.path === '/stellium-calculator' ||
    seo.path === '/planetary-transits';

  const serverJsonLd = {
    '@context': 'https://schema.org',
    '@type': isToolApp ? 'WebApplication' : 'WebPage',
    name: seo.title,
    url: canonicalUrl,
    description: seo.description,
    publisher: {
      '@type': 'Organization',
      name: 'AstroBirthChart',
      logo: imageUrl,
    },
    ...(isToolApp
      ? {
          applicationCategory: 'LifestyleApplication',
          operatingSystem: 'All',
          offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
        }
      : {}),
  };

  const canonicalTag = seo.noindex ? '' : `  <link rel="canonical" href="${safeUrl}" />\n  `;
  const ogUrlAndLd = `${canonicalTag}<meta property="og:url" content="${safeUrl}" />\n    <script id="ssr-json-ld" type="application/ld+json">${JSON.stringify(
    serverJsonLd
  )}</script>`;

  out = out.replace('</head>', `${ogUrlAndLd}\n  </head>`);
  return out;
}

function isAssetOrInternalRequest(reqPath: string): boolean {
  if (
    reqPath.startsWith('/src/') ||
    reqPath.startsWith('/assets/') ||
    reqPath.startsWith('/@') ||
    reqPath.startsWith('/node_modules/') ||
    reqPath.startsWith('/api/')
  ) {
    return true;
  }
  return /\.(js|mjs|ts|tsx|css|map|png|jpg|jpeg|webp|gif|svg|ico|woff2?|ttf|eot|json|xml|txt|zip|webmanifest)$/i.test(
    reqPath
  );
}

async function startServer() {
  const app = express();
  app.set('trust proxy', true);
  const port = Number(process.env.PORT) || 3000;
  const isProd = process.env.NODE_ENV === 'production';

  // Dynamic robots.txt aligned with the live property origin
  app.get('/robots.txt', (req: Request, res: Response) => {
    const origin = getOrigin(req);
    res
      .status(200)
      .type('text/plain; charset=UTF-8')
      .send(`User-agent: *\nAllow: /\nDisallow: /results\n\nSitemap: ${origin}/sitemap.xml\n`);
  });

  // Dynamic XML Sitemap containing all 30 canonical indexable pages
  app.get('/sitemap.xml', (req: Request, res: Response) => {
    const origin = getOrigin(req);
    const today = new Date().toISOString().slice(0, 10);
    const urlItems = ALL_INDEXABLE_ROUTES.filter((r) => !r.noindex)
      .map((entry) => {
        const loc = entry.path === '/' ? `${origin}/` : `${origin}${entry.path}`;
        return `  <url><loc>${escapeXml(loc)}</loc><lastmod>${today}</lastmod><changefreq>${entry.changefreq}</changefreq><priority>${entry.priority}</priority></url>`;
      })
      .join('\n');

    const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlItems}\n</urlset>\n`;
    res.status(200).type('application/xml; charset=UTF-8').send(xml);
  });

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'custom',
    });

    app.use(vite.middlewares);

    app.use('*', async (req: Request, res: Response, next: NextFunction) => {
      const requestPath = (req.originalUrl || req.url || '/').split('?')[0] || '/';
      if (req.method !== 'GET' || isAssetOrInternalRequest(requestPath)) {
        return next();
      }
      try {
        const { statusCode, seo, redirectTo } = resolveRouteSeo(requestPath);
        if (redirectTo) {
          return res.redirect(301, redirectTo);
        }
        const origin = getOrigin(req);
        const templatePath = path.resolve(__dirname, 'index.html');
        const rawHtml = fs.readFileSync(templatePath, 'utf-8');
        const transformed = await vite.transformIndexHtml(req.originalUrl, rawHtml);
        const finalHtml = injectRouteSeoIntoHtml(transformed, seo, origin);

        res.setHeader('X-Robots-Tag', seo.noindex ? 'noindex, follow' : 'index, follow');
        res.status(statusCode).type('text/html; charset=UTF-8').send(finalHtml);
      } catch (err) {
        next(err);
      }
    });
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir, { index: false }));

    app.get('*', (req: Request, res: Response) => {
      const indexHtmlPath = path.join(distDir, 'index.html');
      if (!fs.existsSync(indexHtmlPath)) {
        return res.status(404).send('Build output not found.');
      }
      const requestPath = (req.originalUrl || req.url || '/').split('?')[0] || '/';
      const { statusCode, seo, redirectTo } = resolveRouteSeo(requestPath);
      if (redirectTo) {
        return res.redirect(301, redirectTo);
      }
      const origin = getOrigin(req);
      const rawHtml = fs.readFileSync(indexHtmlPath, 'utf-8');
      const finalHtml = injectRouteSeoIntoHtml(rawHtml, seo, origin);

      res.setHeader('X-Robots-Tag', seo.noindex ? 'noindex, follow' : 'index, follow');
      res.status(statusCode).type('text/html; charset=UTF-8').send(finalHtml);
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`AstroBirthChart server running on http://0.0.0.0:${port}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
