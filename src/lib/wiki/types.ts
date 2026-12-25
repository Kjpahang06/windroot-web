export type Hero = {
	id: string; name: string; role: string; summary: string; cost: number; color: string; how: string; tip: string;
	wait: number[]; skills: string[]; moves: string[]; person: string; memory: string; evo: string[][]; answers: string[];
};
export type Creature = { slug: string; name: string; w: number; h: number; elite: boolean; text: string; hp: number; element: string };
export type Land = {
	id: string; name: string; tagline: string; stage: number; secret: boolean; colors: string[]; text: string;
	elder: string; elderName: string; creatures: Creature[];
};
export type Elder = { id: string; name: string; land: string; note: string; first: string; always: string; hp: number; breath: string[] };
export type Blessing = { slug: string; name: string; element: string; rarity: string; skill: string; text: string };
export type Relic = { slug: string; name: string; rarity: string; text: string };
export type Trait = { slug: string; name: string; benefit: string; cost: string };
export type Guide = { name: string; tag: string; text: string; pic: string };
