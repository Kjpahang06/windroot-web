import { error } from '@sveltejs/kit';
import { elders, lands } from '#lib/wiki/data.ts';

export const entries = () => lands.map(({ id }) => ({ id }));

export function load({ params }) {
	const i = lands.findIndex((l) => l.id === params.id);
	if (i < 0) error(404, 'There is no land by that name.');
	const land = lands[i];
	const elder = elders.find((e) => e.land === land.id)!;
	const open = lands.filter((l) => !l.secret);
	const at = open.indexOf(land);
	const near = (n: number) => { const l = at < 0 ? undefined : open[at + n]; return l && { id: l.id, name: l.name }; };
	return {
		land, elder: { id: elder.id, name: elder.name, first: elder.first, breath: elder.breath },
		others: open.filter((l) => l.stage === land.stage && l !== land && !land.secret).map(({ id, name }) => ({ id, name })),
		before: near(-1), after: near(1)
	};
}
