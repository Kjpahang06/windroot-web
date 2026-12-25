import { site } from '#lib/site.ts';
import heroes from '#lib/data/heroes.json';
import lands from '#lib/data/lands.json';
import elders from '#lib/data/elders.json';

export const prerender = true;

// The pages without an [id] are read from the folders. The place nobody marks on a map is not marked here either.
const plain = Object.keys(import.meta.glob('/src/routes/**/+page.svelte')).filter((p) => !p.includes('[')).map((p) => p.slice('/src/routes'.length, -'/+page.svelte'.length));
const open = lands.filter((l) => !l.secret).map((l) => l.id);
const paths = [...plain, ...heroes.map((h) => `/wiki/heroes/${h.id}`), ...open.map((l) => `/wiki/lands/${l}`), ...elders.filter((e) => open.includes(e.land)).map((e) => `/wiki/elders/${e.id}`)].sort();

export const GET = () =>
	new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths.map((p) => `<url><loc>${site.url}${p || '/'}</loc></url>`).join('\n')}\n</urlset>\n`, { headers: { 'Content-Type': 'application/xml' } });
