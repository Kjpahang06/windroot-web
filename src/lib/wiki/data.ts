// The game's own Codex, as the build of the game exported it. Only the pages' server side reads this file,
// so each page carries no more than the words it shows.
import type { Blessing, Creature, Elder, Guide, Hero, Land, Relic, Trait } from './types.ts';
import heroesJson from '../data/heroes.json';
import landsJson from '../data/lands.json';
import eldersJson from '../data/elders.json';
import blessingsJson from '../data/blessings.json';
import relicsJson from '../data/relics.json';
import traitsJson from '../data/traits.json';
import guideJson from '../data/guide.json';

export const heroes = heroesJson as Hero[];
export const blessings = blessingsJson as Blessing[];
export const relics = relicsJson as Relic[];
export const traits = traitsJson as Trait[];
export const guide = guideJson as Guide[];

// In the order of the road; the secret one last.
const place = (l: Land) => (l.secret ? 9 : l.stage);
export const lands = [...(landsJson as Land[])].sort((a, b) => place(a) - place(b));
export const elders = lands.map((l) => (eldersJson as Elder[]).find((e) => e.id === l.elder)!);

export const landOf = (id: string) => lands.find((l) => l.id === id)!;
export type Look = Pick<Land, 'id' | 'name' | 'colors' | 'secret' | 'stage'>;
export const look = (l: Land): Look => ({ id: l.id, name: l.name, colors: l.colors, secret: l.secret, stage: l.stage });
export type { Blessing, Creature, Elder, Guide, Hero, Land, Relic, Trait };
