<script lang="ts">
	// Pictures from the game. One large, the others beside it; each opens over the page, and the arrow keys turn them.
	import { site } from '#lib/site.ts';
	import Viewer from './Viewer.svelte';
	const shots = site.shots;
	let view = $state<ReturnType<typeof Viewer>>();
</script>

{#if shots.length}
	<section aria-labelledby="shots-h">
		<h2 id="shots-h">Seen on the road</h2>
		<ul>
			{#each shots as s, i (s.src)}
				<li><button onclick={() => view?.open(i)} aria-label="Enlarge: {s.alt}"><img src={s.src} alt={s.alt} width="1920" height="1080" loading="lazy" /></button></li>
			{/each}
		</ul>
	</section>
	<Viewer bind:this={view} pictures={shots} label="Pictures from the game" />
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
	@media (max-width: 760px) {
		ul { display: flex; overflow-x: auto; scroll-snap-type: x mandatory; padding: 0 var(--edge); scroll-padding: var(--edge); scrollbar-color: #8a6a3f #160f0c; }
		li { flex: 0 0 86%; scroll-snap-align: start; }
	}
</style>
