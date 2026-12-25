import { error } from '@sveltejs/kit';
import { heroes } from '#lib/wiki/data.ts';
import outfits from '#lib/wiki/outfits.json';

export const entries = () => heroes.map(({ id }) => ({ id }));

export function load({ params }) {
	const i = heroes.findIndex((h) => h.id === params.id);
	if (i < 0) error(404, 'There is no hero by that name.');
	const at = (n: number) => { const h = heroes[(n + heroes.length) % heroes.length]; return { id: h.id, name: h.name }; };
	return { hero: heroes[i], outfits: (outfits as Record<string, string[][]>)[heroes[i].id], before: at(i - 1), after: at(i + 1) };
}
