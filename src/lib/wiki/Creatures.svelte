<script lang="ts">
	import Sprite from './Sprite.svelte';
	import Vignette from './Vignette.svelte';
	import type { Creature } from './types.ts';
	import { touch } from './words.ts';
	// "land" is one land's id, for a list from a single place.
	let { list, land, level = 3 }: { list: Creature[]; land: string; level?: 3 | 4 } = $props();
	const spot = (slug: string) => ([...slug].reduce((n, c) => (n * 31 + c.charCodeAt(0)) % 997, 7) % 9) * 10 + 10;
</script>

<ul>
	{#each list as c (c.slug)}
		<li id={c.slug} class={{ elite: c.elite }}>
			<Vignette {land} at={spot(c.slug)}><Sprite src="/art/creatures/{c.slug}.webp" w={c.w} h={c.h} frames={12} scale={c.h > 70 ? 1 : 2} seconds={1.3} alt="" /></Vignette>
			<div>
				<svelte:element this={level === 3 ? 'h3' : 'h4'}>{c.name}</svelte:element>
				<p class="facts">{c.elite ? 'Elite, ' : ''}{Math.round(c.hp)} health.{touch[c.element] ? ` ${touch[c.element]}.` : ''}</p>
				<p>{c.text}</p>
			</div>
		</li>
	{/each}
</ul>

<style>
	ul { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 24rem), 1fr)); gap: 1.5rem 2.4rem; }
	li { display: grid; grid-template-columns: 132px minmax(0, 1fr); gap: 1.1rem; align-items: start; }
	li :global(.window) { height: 116px; padding-bottom: 10px; border-bottom: 6px solid var(--l1); }
	li.elite :global(.window) { height: 154px; border-color: var(--gold); }
	h3, h4 { font-size: 1.35rem; }
	p { margin: 0.2rem 0 0; line-height: 1.4; }
	.facts { color: var(--ink-soft); font-style: italic; }
	@media (max-width: 30rem) { li { grid-template-columns: 104px minmax(0, 1fr); gap: 0.9rem; } }
</style>
