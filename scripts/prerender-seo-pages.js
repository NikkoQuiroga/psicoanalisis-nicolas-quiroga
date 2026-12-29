// Generate the actual React routes, including links and metadata. No second
// version of the clinical copy, contact messages or fees to keep in sync.
import fs from "node:fs";
import path from "node:path";
import { text } from "node:stream/consumers";
import { createServer } from "vite";
import { createElement as h } from "react";
import { prerenderToNodeStream } from "react-dom/static";
import { StaticRouter } from "react-router-dom";
import { HelmetProvider } from "@dr.pogodin/react-helmet";
import { storyList } from "../src/content/professionalStories.js";
import { clinicalTextList } from "../src/content/clinicalTexts.js";
import { SITE_URL } from "../src/seo/site.js";

const updated = "2026-12-14";
const feeUpdated = "2026-12-15";
const pages = [
  ["/", "1.0", feeUpdated],
  ["/psicologo-olivos/", "1.0", "2026-12-29"],
  ["/blog/", "0.85", "2026-12-29"],
  ["/psicoanalisis-online/", "0.9", "2026-12-29"],
  ["/contacto/", "0.7", feeUpdated],
  ["/sobrepensamiento-overthinking/", "0.95", "2026-12-29"],
  ["/no-puedo-apagar-la-cabeza/", "0.95", "2026-12-29"],
  ["/sobre-mi/", "0.8", "2026-12-29"],
  ["/faq/", "0.7", feeUpdated],
  ["/ubicacion/", "0.7", "2026-12-29"],
  ["/testimonios/", "0.6"],
  ["/legal/politica-de-privacidad/", "0.2", updated, "yearly"],
  ["/legal/terminos-y-condiciones/", "0.2", feeUpdated, "yearly"],
  ["/legal/consentimiento-informado/", "0.2", feeUpdated, "yearly"],
  ...[...clinicalTextList, ...storyList].map(item => [item.path, "0.75", item.dateModified, "yearly"]),
];

const dist = path.resolve("dist");
const entry = path.join(dist, "index.html");
const source = fs.readFileSync(entry, "utf8");
// Retain the original template when running npm run seo:prerender again.
const template = source
  .replace(/<!-- SEO:start -->[\s\S]*?<!-- SEO:end -->\s*/, "")
  .replace(/<div id="root" data-path="[^"]*">[\s\S]*<!-- root:end -->/, '<div id="root"></div>');

async function renderPage(App, route) {
  const context = {};
  const tree = h(HelmetProvider, { context }, h(StaticRouter, { location: route }, h(App)));
  const { prelude } = await prerenderToNodeStream(tree);
  const body = await text(prelude);
  const head = ["title", "meta", "link", "script"].map(key => context.helmet[key].toString()).join("\n    ");
  if (!body.includes("<h1") || !head.includes(`href="${SITE_URL}${route}"`)) {
    throw new Error(`Missing content or canonical URL for ${route}`);
  }
  const html = template
    .replace("</head>", () => `<!-- SEO:start -->${head}<!-- SEO:end -->\n  </head>`)
    .replace('<div id="root"></div>', () => `<div id="root" data-path="${route}">${body}</div><!-- root:end -->`);
  const directory = path.join(dist, route);
  fs.mkdirSync(directory, { recursive: true });
  fs.writeFileSync(path.join(directory, "index.html"), html);
}

const vite = await createServer({
  mode: "production",
  configFile: false,
  server: { middlewareMode: true, ws: false, hmr: false, watch: null },
  optimizeDeps: { noDiscovery: true },
  appType: "custom",
});
try {
  const { default: App } = await vite.ssrLoadModule("/src/App.jsx");
  for (const [route] of pages) await renderPage(App, route);
  for (const route of ["/gracias/", "/aviso-internacional/"]) await renderPage(App, route);
} finally {
  await vite.close();
}

const entries = pages.map(([route, priority, lastmod = updated, freq = "monthly"]) => `  <url>
    <loc>${SITE_URL}${route}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${freq}</changefreq>
    <priority>${priority}</priority>
  </url>`).join("\n");
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries}
</urlset>
`;
fs.writeFileSync(path.join(dist, "sitemap.xml"), sitemap);
fs.writeFileSync(path.resolve("public/sitemap.xml"), sitemap);
console.log(`Generated static HTML and ${pages.length} canonical sitemap entries.`);
