import { blessings, guide, heroes, lands, relics, traits } from '#lib/wiki/data.ts';

export const load = () => ({
	guide,
	counts: { heroes: heroes.length, lands: lands.length, creatures: lands.reduce((n, l) => n + l.creatures.length, 0), blessings: blessings.length, relics: relics.length, traits: traits.length }
});
