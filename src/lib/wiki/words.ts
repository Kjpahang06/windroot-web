export const step = ['First', 'Second', 'Third', 'Last'];
export const rarities = ['Common', 'Rare', 'Epic', 'Legendary', 'Mythic'];
export const elements = ['Wind', 'Root', 'Ember', 'Frost', 'Spore', 'Storm'];

// What a creature's hits do to you besides hurting.
export const touch: Record<string, string> = { Fire: 'Its hits burn', Frost: 'Its hits chill', Poison: 'Its hits poison', Wind: 'Its hits shove you' };

export const secretHint = 'Something hums under the third place. It is a secret.';

// The colours of a land, for a style attribute: dark, middle and light leaves, its mist, its sun.
export const tint = (c: string[]) => `--l0:${c[0]};--l1:${c[1]};--l2:${c[2]};--mist:${c[3]};--sun:${c[4]}`;

export const chapters = [
	{ path: '', name: 'Start here' },
	{ path: 'heroes', name: 'Heroes' },
	{ path: 'lands', name: 'Lands' },
	{ path: 'elders', name: 'Elders' },
	{ path: 'creatures', name: 'Creatures' },
	{ path: 'blessings', name: 'Blessings' },
	{ path: 'relics', name: 'Relics' },
	{ path: 'traits', name: 'Traits' }
] as const;
