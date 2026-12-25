import { lands } from '#lib/wiki/data.ts';
export const load = () => ({ lands: lands.map(({ id, name, tagline, stage, secret, elderName, colors }) => ({ id, name, tagline, stage, secret, elderName, colors })) });
