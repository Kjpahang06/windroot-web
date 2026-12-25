import { error } from '@sveltejs/kit';
import { elders, landOf, look } from '#lib/wiki/data.ts';

export const entries = () => elders.map(({ id }) => ({ id }));

export function load({ params }) {
	const elder = elders.find((e) => e.id === params.id);
	if (!elder) error(404, 'There is no elder by that name.');
	const open = elders.filter((e) => !landOf(e.land).secret);
	const at = open.indexOf(elder);
	const near = (n: number) => { const e = at < 0 ? undefined : open[at + n]; return e && { id: e.id, name: e.name }; };
	return { elder, land: look(landOf(elder.land)), tagline: landOf(elder.land).tagline, before: near(-1), after: near(1) };
}
