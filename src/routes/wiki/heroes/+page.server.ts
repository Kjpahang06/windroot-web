import { heroes } from '#lib/wiki/data.ts';
export const load = () => ({ heroes: heroes.map(({ id, name, role, summary, cost }) => ({ id, name, role, summary, cost })) });
