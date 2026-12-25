<script lang="ts">
	// Pictures from the game. One large, the others beside it; each opens over the page, and the arrow keys turn them.
	import { site } from '#lib/site.ts';
	const shots = site.shots;
	let at = $state(0);
	let box = $state<HTMLDialogElement>();
	function open(i: number) { at = i; box?.showModal(); }
	const turn = (by: number) => (at = (at + by + shots.length) % shots.length);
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
		<img src={shots[at].src} alt={shots[at].alt} width="1920" height="1080" />
		<div class="bar">
			<button onclick={() => turn(-1)}>Back</button>
			<p aria-live="polite">{shots[at].alt}</p>
			<button onclick={() => turn(1)}>Next</button>
			<button onclick={() => box?.close()}>Close</button>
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
	dialog { border: 0; padding: 0; background: #0b1416; color: var(--parch); width: min(96vw, calc((100svh - 7rem) * 16 / 9)); max-width: none; box-shadow: 0 0 0 4px #0b1f22, 0 0 0 7px #b98642, 0 0 0 11px #0b1f22; }
	dialog::backdrop { background: #050c0ee6; }
	.bar { display: flex; align-items: center; gap: 0.3rem 1rem; padding: 0.5rem 0.9rem; }
	.bar p { flex: 1; margin: 0; max-width: none; text-align: center; line-height: 1.25; }
	.bar button { background: none; border: 0; padding: 0.7rem 0.5rem; font: 700 1.1rem/1 var(--head); }
	.bar button:hover { color: var(--gold); }
	@media (max-width: 760px) {
		ul { display: flex; overflow-x: auto; scroll-snap-type: x mandatory; padding: 0 var(--edge); scroll-padding: var(--edge); scrollbar-color: #8a6a3f #160f0c; }
		li { flex: 0 0 86%; scroll-snap-align: start; }
		.bar { flex-wrap: wrap; justify-content: space-between; }
		.bar p { order: -1; flex-basis: 100%; padding-top: 0.4rem; }
	}
</style>
