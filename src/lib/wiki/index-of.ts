// Everything that can be looked up, loaded only when somebody starts to search.
import { blessings, elders, guide, heroes, landOf, lands, relics, traits } from './data.ts';

export type Found = { name: string; kind: string; about: string; href: string; pic: string; w: number; h: number; sheet: number; words: string; secret: boolean };

const row = (name: string, kind: string, about: string, href: string, pic: string, words: string, secret = false, w = 84, h = 84, sheet = 1): Found => ({
	name, kind, about, href, pic, words: words.toLowerCase(), secret, w, h, sheet
});

export const everything: Found[] = [
	...heroes.map((h) => row(h.name, h.role, h.summary, `wiki/heroes/${h.id}`, `/art/skills/${h.id}-3.webp`, [h.role, h.summary, ...h.skills, ...h.evo.map((e) => e[0])].join(' '))),
	...lands.map((l) => row(l.name, 'Land', l.tagline, `wiki/lands/${l.id}`, `/art/lands/${l.id}-s.webp`, l.tagline + ' ' + l.elderName, l.secret)),
	...elders.map((e) => row(e.name, 'Elder', 'Waits at the end of ' + landOf(e.land).name, `wiki/elders/${e.id}`, `/art/elders/${e.id}.webp`, landOf(e.land).name + ' ' + e.breath.join(' '), landOf(e.land).secret, 144, 144, 12)),
	...lands.flatMap((l) => l.creatures.map((c) => row(c.name, c.elite ? 'Elite creature' : 'Creature', 'Lives in ' + l.name, `wiki/creatures#${c.slug}`, `/art/creatures/${c.slug}.webp`, l.name + ' ' + c.element, l.secret, c.w, c.h, 12))),
	...blessings.map((b) => row(b.name, `${b.element} blessing`, b.text, `wiki/blessings#${b.slug}`, `/art/blessings/${b.slug}.webp`, `${b.element} ${b.rarity} ${b.skill} ${b.text}`)),
	...relics.map((r) => row(r.name, 'Relic', r.text, `wiki/relics#${r.slug}`, `/art/relics/${r.slug}.webp`, `${r.rarity} ${r.text}`)),
	...traits.map((t) => row(t.name, 'Trait', t.benefit, `wiki/traits#${t.slug}`, `/art/traits/${t.slug}.webp`, `${t.benefit} ${t.cost}`)),
	...guide.map((g) => row(g.name, 'Guide', g.tag, 'wiki#' + g.name.toLowerCase().replace(/[^a-z]+/g, '-'), '', g.text))
];

// Names first, then anything whose words match. A secret only answers to (most of) its own name, and comes last.
export function search(query: string, most = 9): Found[] {
	const parts = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
	if (!parts.length) return [];
	const whole = parts.join(' ');
	const hits: { f: Found; score: number }[] = [];
	for (const f of everything) {
		const name = f.name.toLowerCase();
		if (f.secret) {
			const own = name.replace(/^the /, ''), asked = whole.replace(/^the /, '');
			if (own.startsWith(asked) && asked.length >= own.length * 0.6) hits.push({ f, score: 6 });
			continue;
		}
		if (!parts.every((p) => name.includes(p) || (' ' + f.words).includes(' ' + p) || f.kind.toLowerCase().includes(p))) continue;
		hits.push({ f, score: name === whole ? 0 : name.startsWith(whole) ? 1 : name.split(' ').some((w) => w.startsWith(parts[0])) ? 2 : parts.every((p) => name.includes(p)) ? 3 : f.kind.toLowerCase().startsWith(whole) ? 4 : 5 });
	}
	return hits.sort((a, b) => a.score - b.score).slice(0, most).map((h) => h.f);
}
