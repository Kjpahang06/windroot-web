<script lang="ts">
	import Head from '#lib/components/Head.svelte';
	import Film from '#lib/components/Film.svelte';
	import TitleScene from '#lib/components/TitleScene.svelte';
	import { site } from '#lib/site.ts';
	const some = site.trailer || site.gameplay;
</script>

<Head title="Windroot trailers" text="The official trailer and the gameplay trailer of Windroot." />

{#if some}
	<div class="wrap">
		<h1>Trailers</h1>
		{#if site.trailer}<Film src={site.trailer.src} poster={site.trailer.poster} name="Official trailer" note="The story, and what stands in its way." />{/if}
		{#if site.gameplay}<Film src={site.gameplay.src} poster={site.gameplay.poster} name="Gameplay trailer" note="All sixteen heroes at work." />{/if}
		<p class="on"><a class="plank" href="/play">Play in your browser</a></p>
	</div>
{:else}
	<section class="soon">
		<TitleScene />
		<div>
			<h1>Trailers</h1>
			<p>Two are being cut: one for the story, one for the fighting. Until they are here, the game itself is the best trailer there is.</p>
			<a class="plank" href="/play">Play in your browser</a>
		</div>
	</section>
{/if}

<style>
	.wrap { max-width: 1240px; margin: 0 auto; padding: clamp(2rem, 5vw, 4rem) var(--edge) 5rem; display: grid; gap: 2.6rem; }
	.on { margin: 0 0 0 -9px; }
	.soon { position: relative; height: calc(100svh - 5rem); min-height: 520px; max-height: 1100px; overflow: hidden; }
	.soon::after { content: ''; position: absolute; inset: 0; background: linear-gradient(90deg, #071a2be0, #071a2b80 36%, transparent 62%); }
	.soon div { position: absolute; z-index: 3; left: var(--edge); top: 50%; translate: 0 -50%; max-width: min(44vw, 34rem); text-shadow: 0 2px 0 #0b1f22; }
	.soon p { font-size: var(--s1); line-height: 1.35; margin: 1.1rem 0 1.4rem; color: #fff6dc; }
	.soon a { margin-left: 0; }
	@media (max-aspect-ratio: 1/1) {
		.soon::after { background: linear-gradient(#071a2bd9, #071a2b59 45%, transparent 65%); }
		.soon div { top: 2rem; right: var(--edge); translate: none; max-width: none; }
	}
</style>
