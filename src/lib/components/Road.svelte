<script lang="ts">
	import { fade } from 'svelte/transition';
	// A run is four places. At each one there is a choice, as in the game: this is the real map.
	import lands from '#lib/data/lands.json';
	const stages = [0, 1, 2, 3].map((s) => lands.filter((l) => l.stage === s && !l.secret));
	const ask = ['Where do you begin?', 'Then where?', 'Deeper now.', 'The last place before the Tree.'];
	const soft = { duration: 300 };
	let road = $state<(string | null)[]>([null, null, null, null]);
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
		<fieldset class={['fork', { picked: road[s] }]}>
			<legend>{ask[s]}</legend>
			{#each places as l (l.id)}
				<label class={['place', { on: road[s] === l.id }]} style="--a:{l.colors[1]};--b:{l.colors[2]}">
					<input type="radio" name="stage-{s}" value={l.id} bind:group={road[s]} />
					<img src="/art/islands/{l.id}.webp" alt="" width="1280" height="720" loading="lazy" />
					<span class="name">{l.name}</span>
					<span class="rule">{l.tagline}</span>
				</label>
			{/each}
		</fieldset>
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
</section>

<style>
	section { background: linear-gradient(#16301b, #14282a 18%, #101d2b 60%, #17120f); padding: clamp(3.5rem, 8vw, 6.5rem) 0 4rem; position: relative; }
	.top { padding: 0 var(--edge) 2.2rem; }
	h2 { margin-bottom: 1rem; }
	/* A row keeps its height. The land you pick opens sideways until its whole picture shows; the others make room. */
	.fork { --tall: min(64svh, 43vw); border: 0; margin: 0 0 6px; padding: 0; min-width: 0; display: flex; flex-wrap: wrap; gap: 6px; }
	legend { float: left; width: 100%; padding: 1.4rem var(--edge) 0.8rem; font: 700 var(--s1) / 1.1 var(--head); color: #e9d9ae; }
	.place { position: relative; flex: 1 1 0; min-width: 0; height: var(--tall); overflow: hidden; cursor: pointer; display: grid; grid-template-columns: minmax(0, 1fr); align-content: end; padding: 1.1rem 1.4rem 1.2rem; color: #fff8e2; background: #1c2b2a; transition: flex 520ms cubic-bezier(0.3, 0.7, 0.2, 1), filter 300ms; }
	legend + .place { padding-left: var(--edge); }
	.place input { position: absolute; opacity: 0; inset: 0; width: 100%; height: 100%; margin: 0; cursor: pointer; }
	.place img { position: absolute; left: 50%; top: 0; width: max(100%, calc(var(--tall) * 16 / 9)); max-width: none; height: 100%; translate: -50% 0; object-fit: cover; object-position: 50% 45%; }
	.place::after { content: ''; position: absolute; inset: 58% 0 0; background: linear-gradient(#0000, color-mix(in srgb, var(--a) 30%, #060d10 70%)); opacity: 0.85; pointer-events: none; }
	.name, .rule { position: relative; z-index: 1; text-shadow: 0 2px 0 #000a; pointer-events: none; }
	.name { font: 700 var(--s2) / 1.05 var(--head); }
	.rule { width: min(34ch, 80vw); line-height: 1.3; margin-top: 0.25rem; min-height: 2.6em; transition: opacity 260ms; }
	.picked .on { flex: 0 0 calc(var(--tall) * 16 / 9); }
	.picked .place:not(.on) { filter: brightness(0.45) saturate(0.55); }
	.picked .place:not(.on) .rule { opacity: 0; }
	.picked .place:not(.on):hover { filter: brightness(0.8); }
	.place:has(:focus-visible) { outline: 4px solid var(--gold); outline-offset: -6px; }
	.end { padding: 2.2rem var(--edge) 0; min-height: 21rem; }
	.end h3 { font-size: var(--s2); margin-bottom: 0.6rem; }
	.end .plank { margin-top: 1rem; }
	@media (max-width: 760px) {
		.fork { --tall: 56.25vw; display: block; }
		legend { float: none; }
		.place { padding-left: var(--edge); margin-bottom: 6px; }
		.place::after { inset: 50% 0 0; }
		.rule { min-height: 0; }
		.end { min-height: 24rem; }
	}
	@media (prefers-reduced-motion: reduce) { .place, .rule { transition: none; } }
</style>
