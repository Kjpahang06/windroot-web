<script lang="ts">
	import { fade } from 'svelte/transition';
	import Sprite from './Sprite.svelte';
	// A run is four places. At each one there is a choice, as in the game: this is the real map.
	import lands from '#lib/data/lands.json';
	import Viewer from './Viewer.svelte';
	const stages = [0, 1, 2, 3].map((s) => lands.filter((l) => l.stage === s && !l.secret));
	const ask = ['Where do you begin?', 'Then where?', 'Deeper now.', 'The last place before the Tree.'];
	const place = ['First land', 'Second land', 'Third land', 'Last land'];
	const soft = { duration: 300 };
	let road = $state<(string | null)[]>([null, null, null, null]);
	const open = stages.flat();
	const pictures = open.map((l) => ({ src: `/art/islands/${l.id}.webp`, alt: `${l.name} from the air`, name: l.name, text: l.tagline }));
	let view = $state<ReturnType<typeof Viewer>>();
	const land = (id: string | null) => lands.find((l) => l.id === id);
	const chosen = $derived(road.map(land));
	const done = $derived(road.every(Boolean));
	// Until a land is picked its frame shows the ones you could pick, one after another.
	let near = $state(false), beat = $state(0);
	let end: HTMLElement;
	$effect(() => {
		let id: ReturnType<typeof setInterval> | undefined;
		const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
		const eye = new IntersectionObserver(([e]) => {
			clearInterval(id);
			if (!e.isIntersecting) return;
			near = true;
			if (!still) id = setInterval(() => beat++, 3200);
		}, { rootMargin: '700px' });
		eye.observe(end);
		return () => { eye.disconnect(); clearInterval(id); };
	});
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
	<!-- The road itself: always there, and filled in land by land. It keeps its height, so nothing jumps. -->
	<div class="end" bind:this={end}>
		<h3>Your road</h3>
		<ol class="road">
			{#each chosen as l, s (s)}
				<li class={{ walked: l }}>
					<a href="#fork-{s}" aria-label={l ? `${place[s]}: ${l.name}, ${l.elderName}. Change it` : `${place[s]}: choose one`}>
						<span class="pic">
							{#if l}{#key l.id}<span class="land" style="background-image:url(/art/lands/{l.id}.webp)" in:fade={soft}><Sprite src="/art/elders/{l.elder}.webp" w={144} frames={8} cols={12} rows={2} scale={2} seconds={1.6} /></span>{/key}
							{:else if near}{#each stages[s] as o, i (o.id)}<span class={['land', 'maybe', { now: (beat + s) % stages[s].length === i }]} style="background-image:url(/art/lands/{o.id}.webp)"><Sprite src="/art/elders/{o.elder}.webp" w={144} frames={8} cols={12} rows={2} scale={2} still /></span>{/each}{/if}
						</span>
						<b>{l ? l.name : place[s]}</b>
						<span class="who">{l ? l.elderName : stages[s].length === 2 ? 'Two ways to go' : 'Three ways to go'}</span>
					</a>
				</li>
			{/each}
			<li class={['home', { walked: done }]}>
				<div>
					<span class="pic"><img src="/art/lands/tree0.webp" alt="" width="900" height="270" loading="lazy" /><img class="green" src="/art/lands/tree4.webp" alt="" width="900" height="270" loading="lazy" /></span>
					<b>The World Tree</b>
					<span class="who">{done ? 'It is waiting for the seed' : 'Home, at the end of the road'}</span>
				</div>
			</li>
		</ol>
		<div class="foot">
			<p aria-live="polite">{done ? 'Four elders stand on it, and each will ask you to stop.' : `Pick one land from each row above. ${road.filter(Boolean).length} of 4 chosen.`}</p>
			{#if done}<a class="plank" href="/play" in:fade={soft}>Walk it</a>{/if}
		</div>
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
	.end { padding: 3rem var(--edge) 0; }
	.end h3 { font-size: var(--s2); margin-bottom: 1.4rem; }
	.road { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 0 clamp(14px, 2.2vw, 40px); }
	.road li { position: relative; }
	/* the branch from one land to the next: bare wood, and gold once you have been there */
	.road li:not(:last-child)::after { content: ''; position: absolute; left: 100%; top: calc(clamp(130px, 14vw, 230px) / 2 - 6px); width: clamp(14px, 2.2vw, 40px); height: 12px; background: linear-gradient(#17100c 0 3px, #8a6642 3px 6px, #5f442c 6px 9px, #17100c 9px); transition: filter 300ms; }
	.road li.walked:not(:last-child)::after { background: linear-gradient(#17100c 0 3px, #ffdf8a 3px 6px, #d8932f 6px 9px, #17100c 9px); }
	.road a, .road li > div { display: grid; color: inherit; text-decoration: none; }
	.pic { position: relative; display: grid; place-items: center; height: clamp(130px, 14vw, 230px); padding: 0; border: 1px solid transparent; border-image: url(/art/ui/frame.png) 27 / 27px / 0 stretch; image-rendering: pixelated; background: #0f1b1c padding-box; }
	.pic::after { content: ''; position: absolute; inset: -1px; border: 1px solid transparent; border-image: url(/art/ui/frame.png) 27 / 27px / 0 stretch; pointer-events: none; }
	.land, .home img { position: absolute; inset: 9px; }
	.land { background-size: cover; background-position: 50% 100%; overflow: hidden; }
	.land :global(.sprite) { position: absolute; left: calc(50% - var(--w) / 2); top: calc(50% - var(--h) / 2); }
	.home img { width: calc(100% - 18px); height: calc(100% - 18px); object-fit: cover; object-position: 80% 50%; }
	.home .green { opacity: 0; transition: opacity 900ms; }
	.home.walked .green { opacity: 1; }
	/* a land not picked yet: dusk over it, and its elder only a shape */
	.maybe { opacity: 0; transition: opacity 1100ms; }
	.maybe.now { opacity: 1; }
	.maybe::after { content: ''; position: absolute; inset: 0; background: #0b1a2247; }
	.maybe :global(.sprite) { filter: brightness(0.3) saturate(0.7); z-index: 1; }
	.road a:hover .maybe::after { background: #0b1a2214; }
	.road b { font: 700 var(--s1) / 1.15 var(--head); margin-top: 0.9rem; color: #fff3cf; }
	.road li:not(.walked) b { color: #c9bc95; }
	.who { font-size: 1.1rem; line-height: 1.3; color: #c9bc95; margin-top: 0.2rem; min-height: 2.6em; }
	.road a:hover b { text-decoration: underline; text-underline-offset: 0.18em; }
	.foot { display: flex; flex-wrap: wrap; align-items: center; gap: 0.8rem 2rem; min-height: 4rem; margin-top: 1rem; }
	.foot p { margin: 0; }
	@media (max-width: 1350px) { .land :global(.sprite) { scale: 0.5; } }
	@media (min-width: 1900px) { .home img { object-position: 96% 50%; } }
	@media (max-width: 760px) {
		.fork { display: block; }
		.place { width: 100%; height: 50vw; padding-left: var(--edge); margin-bottom: 6px; }
		.rule { min-height: 0; }
		.road { grid-template-columns: minmax(0, 1fr); gap: 14px; }
		.road a, .road li > div { grid-template-columns: 44% minmax(0, 1fr); grid-template-rows: 1fr 1fr; column-gap: 1.1rem; }
		.pic { grid-row: 1 / 3; height: 29vw; min-height: 104px; }
		.road b { align-self: end; margin: 0; font-size: 1.3rem; }
		.who { min-height: 0; }
		.road li:not(:last-child)::after { left: 22%; top: 100%; width: 12px; height: 14px; margin-left: -6px; background: linear-gradient(90deg, #17100c 0 3px, #8a6642 3px 6px, #5f442c 6px 9px, #17100c 9px); }
		.road li.walked:not(:last-child)::after { background: linear-gradient(90deg, #17100c 0 3px, #ffdf8a 3px 6px, #d8932f 6px 9px, #17100c 9px); }
		.foot { min-height: 8.5rem; align-content: start; }
	}
	@media (prefers-reduced-motion: reduce) { .place img, .name, .home .green, .maybe { transition: none; } }
</style>
