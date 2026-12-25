import { blessings, guide } from '#lib/wiki/data.ts';
export const load = () => ({ blessings, combos: guide.find((g) => g.name === 'Combos')!.text.split('\n\n') });
