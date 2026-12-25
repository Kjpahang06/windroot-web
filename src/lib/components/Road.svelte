<script lang="ts">
	import { fade } from 'svelte/transition';
	// A run is four places. At each one there is a choice, as in the game: this is the real map.
	import lands from '#lib/data/lands.json';
	import Viewer from './Viewer.svelte';
	const stages = [0, 1, 2, 3].map((s) => lands.filter((l) => l.stage === s && !l.secret));
	const ask = ['Where do you begin?', 'Then where?', 'Deeper now.', 'The last place before the Tree.'];
	const soft = { duration: 300 };
	let road = $state<(string | null)[]>([null, null, null, null]);
	const open = stages.flat();
	const pictures = open.map((l) => ({ src: `/art/islands/${l.id}.webp`, alt: `${l.name} from the air`, name: l.name, text: l.tagline }));
	let view = $state<ReturnType<typeof Viewer>>();
	const land = (id: string | null) => lands.find((l) => l.id === id);
	const chosen = $derived(road.map(land));
	const done = $derived(road.every(Boolean));
	const count = stages.reduce((n, s) => n * s.length, 1);
</script>

<section aria-labelledby="road-h">
	<div class="top">
		<h2 id="road-h">Choose your road</h2>
		<p>The World Tree has gone quiet. You carry its last seed through four broken places, and an elder waits at the end of each. There are {count} roads you can see, and one place nobody marks on a map.</p>
	</div>
	{#each stages as places, s (s)}
		<div class={['fork', { picked: road[s] }]} role="group" aria-labelledby="fork-{s}">
			<h3 id="fork-{s}">{ask[s]}</h3>
			{#each places as l (l.id)}
				<button class={['place', { on: road[s] === l.id }]} style="--a:{l.colors[1]};--b:{l.colors[2]}" aria-pressed={road[s] === l.id} aria-haspopup="dialog" onclick={() => { road[s] = l.id; view?.open(open.indexOf(l)); }}>
					<img src="/art/islands/{l.id}.webp" alt="" width="1280" height="720" loading="lazy" />
					<span class="name">{l.name}</span>
					<span class="rule">{l.tagline}</span>
				</button>
			{/each}
		</div>
	{/each}
	<div class="end" aria-live="polite">
		{#if done}
			<div in:fade={soft}>
			<h3>Your road</h3>
			<p>{chosen.map((l) => l!.name).join(', then ')}, and home to the World Tree.</p>
			<p>{chosen.map((l) => l!.elderName).join(', ')} will each ask you to stop.</p>
			<a class="plank" href="/play">Walk it</a>
			</div>
		{:else}
			<p>{road.filter(Boolean).length} of 4 chosen.</p>
		{/if}
	</div>
	<Viewer bind:this={view} {pictures} label="The lands from the air" />
</section>

<style>
	section { background: linear-gradient(#16301b, #14282a 18%, #101d2b 60%, #17120f); padding: clamp(3.5rem, 8vw, 6.5rem) 0 4rem; position: relative; }
	.top { padding: 0 var(--edge) 2.2rem; }
	h2 { margin-bottom: 1rem; }
	/* A click picks a land and shows its whole picture in the pop-up. Nothing in the row changes its size. */
	.fork { margin: 0 0 6px; display: flex; flex-wrap: wrap; gap: 6px; }
	.fork h3 { width: 100%; padding: 1.4rem var(--edge) 0.8rem; font: 700 var(--s1) / 1.1 var(--head); color: #e9d9ae; }
	.place { position: relative; flex: 1 1 0; min-width: 0; height: clamp(230px, 27vw, 460px); border: 0; text-align: left; overflow: hidden; display: grid; grid-template-columns: minmax(0, 1fr); align-content: end; padding: 1.1rem 1.4rem 1.2rem; color: #fff8e2; background: #1c2b2a; }
	h3 + .place { padding-left: var(--edge); }
	.place img { position: absolute; inset: 0; width: 100%; max-width: none; height: 100%; object-fit: cover; object-position: 50% 45%; transition: scale 700ms cubic-bezier(0.2, 0.7, 0.2, 1), filter 300ms; }
	.place:hover img { scale: 1.04; }
	.place::after { content: ''; position: absolute; inset: 45% 0 0; background: linear-gradient(#0000, color-mix(in srgb, var(--a) 30%, #060d10 70%)); opacity: 0.9; pointer-events: none; }
	/* the land you picked: a seed beside its name */
	.name { justify-self: start; background: url(/art/bits/seed.webp) 0 50% / 22px 24px no-repeat; background-position: -40px 50%; padding-left: 0; transition: padding-left 260ms, background-position 260ms; }
	.on .name { padding-left: 34px; background-position: 0 50%; }
	.name, .rule { position: relative; z-index: 1; text-shadow: 0 2px 0 #000a; }
	.name { font: 700 var(--s2) / 1.05 var(--head); }
	.rule { max-width: 34ch; line-height: 1.3; margin-top: 0.25rem; min-height: 2.6em; }
	.picked .place:not(.on) img { filter: brightness(0.6) saturate(0.7); }
	.picked .place:not(.on):hover img { filter: none; }
	.place:focus-visible { outline: 4px solid var(--gold); outline-offset: -6px; }
	.end { padding: 2.2rem var(--edge) 0; min-height: 21rem; }
	.end h3 { font-size: var(--s2); margin-bottom: 0.6rem; }
	.end .plank { margin-top: 1rem; }
	@media (max-width: 760px) {
		.fork { display: block; }
		.place { width: 100%; height: 50vw; padding-left: var(--edge); margin-bottom: 6px; }
		.rule { min-height: 0; }
		.end { min-height: 24rem; }
	}
	@media (prefers-reduced-motion: reduce) { .place img, .name { transition: none; } }
</style>
