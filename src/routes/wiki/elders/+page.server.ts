import { elders, landOf, look } from '#lib/wiki/data.ts';
export const load = () => ({ elders: elders.map((e) => ({ id: e.id, name: e.name, first: e.first, land: look(landOf(e.land)) })) });
