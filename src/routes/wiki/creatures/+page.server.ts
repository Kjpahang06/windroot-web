import { lands, look } from '#lib/wiki/data.ts';
export const load = () => ({ lands: lands.map((l) => ({ ...look(l), creatures: l.creatures })) });
