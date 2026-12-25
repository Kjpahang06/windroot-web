<script lang="ts">
	// Pictures from the game. One large, the others beside it; each opens over the page, and the arrow keys turn them.
	import { site } from '#lib/site.ts';
	const shots = site.shots;
	let at = $state(0);
	let under = $state(-1); // the picture before, below the one that fades in
	let want = 0;
	let box = $state<HTMLDialogElement>();
	const kept = new Map<string, HTMLImageElement>();
	function fetchPic(i: number) {
		const src = shots[(i + shots.length) % shots.length].src;
		let pic = kept.get(src);
		if (!pic) { pic = new Image(); pic.src = src; kept.set(src, pic); }
		return pic.decode().catch(() => {});
	}
	function near() { fetchPic(want + 1); fetchPic(want - 1); }
	function open(i: number) { want = at = i; under = -1; box?.showModal(); near(); }
	// the new picture comes in only when it is whole
	async function turn(by: number) {
		const next = (want = (want + by + shots.length) % shots.length);
		await fetchPic(next);
		if (next !== want || next === at) return;
		under = at;
		at = next;
		near();
	}
	function key(e: KeyboardEvent) {
		if (e.key === 'ArrowRight') turn(1);
		else if (e.key === 'ArrowLeft') turn(-1);
		else return;
		e.preventDefault();
	}
</script>

{#if shots.length}
	<section aria-labelledby="shots-h">
		<h2 id="shots-h">Seen on the road</h2>
		<ul>
			{#each shots as s, i (s.src)}
				<li><button onclick={() => open(i)} aria-label="Enlarge: {s.alt}"><img src={s.src} alt={s.alt} width="1920" height="1080" loading="lazy" /></button></li>
			{/each}
		</ul>
	</section>
	<!-- svelte-ignore a11y_no_noninteractive_element_interactions, a11y_click_events_have_key_events -->
	<dialog bind:this={box} aria-label="Pictures from the game" onkeydown={key} onclick={(e) => { if (e.target === box) box?.close(); }}>
		<div class="pic">
			{#if under >= 0}<img src={shots[under].src} alt="" width="1920" height="1080" />{/if}
			{#key at}<img class={{ new: under >= 0 }} src={shots[at].src} alt={shots[at].alt} width="1920" height="1080" />{/key}
		</div>
		<div class="bar">
			<button class="plank small quiet" onclick={() => turn(-1)}>Back</button>
			<p aria-live="polite">{shots[at].alt}</p>
			<button class="plank small" onclick={() => turn(1)}>Next</button>
			<button class="plank small quiet" onclick={() => box?.close()}>Close</button>
		</div>
	</dialog>
{/if}

<style>
	section { background: linear-gradient(#160f0c, #2a1c13); padding: 1rem 0 clamp(2rem, 5vw, 4rem); }
	h2 { padding: 0 var(--edge); margin-bottom: 1.6rem; }
	ul { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; }
	li:first-child { grid-area: span 2 / span 2; }
	li button { display: block; width: 100%; height: 100%; padding: 0; border: 0; background: #0b1416; overflow: hidden; }
	li button:focus-visible { outline-offset: -5px; }
	img { width: 100%; height: 100%; aspect-ratio: 16 / 9; object-fit: cover; }
	li img { filter: brightness(0.92); }
	li button:hover img { filter: brightness(1.08); }
	dialog { border: 0; padding: 0; background: #0b1416; color: var(--parch); width: min(96vw, calc((100svh - 7.5rem) * 16 / 9)); max-width: none; box-shadow: 0 0 0 4px #0b1f22, 0 0 0 7px #b98642, 0 0 0 11px #0b1f22; opacity: 0; scale: 0.96; transition: opacity 240ms, scale 240ms cubic-bezier(0.2, 0.8, 0.2, 1), display 240ms allow-discrete, overlay 240ms allow-discrete; }
	dialog[open] { opacity: 1; scale: 1; }
	dialog::backdrop { background: #050c0ee6; opacity: 0; transition: opacity 240ms, display 240ms allow-discrete, overlay 240ms allow-discrete; }
	dialog[open]::backdrop { opacity: 1; }
	@starting-style {
		dialog[open] { opacity: 0; scale: 0.96; }
		dialog[open]::backdrop { opacity: 0; }
	}
	.pic { display: grid; aspect-ratio: 16 / 9; background: #0b1416; }
	.pic img { grid-area: 1 / 1; min-width: 0; min-height: 0; }
	.new { animation: arrive-here 260ms ease-out both; }
	@keyframes arrive-here { from { opacity: 0; } }
	.bar { display: flex; align-items: center; gap: 0.4rem 0.8rem; padding: 0.4rem 0.7rem; }
	/* room for two lines, so a longer caption never moves the buttons */
	.bar p { flex: 1; margin: 0; max-width: none; min-height: 2.5em; display: grid; place-content: center; text-align: center; line-height: 1.25; }
	@media (max-width: 760px) {
		ul { display: flex; overflow-x: auto; scroll-snap-type: x mandatory; padding: 0 var(--edge); scroll-padding: var(--edge); scrollbar-color: #8a6a3f #160f0c; }
		li { flex: 0 0 86%; scroll-snap-align: start; }
		.bar { flex-wrap: wrap; justify-content: space-between; gap: 0.2rem 0.3rem; }
		.bar p { order: -1; flex-basis: 100%; margin-top: 0.4rem; font-size: 1.08rem; }
	}
	@media (prefers-reduced-motion: reduce) { dialog, dialog::backdrop { transition: none; } .new { animation: none; } }
</style>
