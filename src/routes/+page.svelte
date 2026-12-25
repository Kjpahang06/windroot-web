<script lang="ts">
	import Head from '#lib/components/Head.svelte';
	import TitleScene from '#lib/components/TitleScene.svelte';
	import WindField from '#lib/components/WindField.svelte';
	import HeroLine from '#lib/components/HeroLine.svelte';
	import Road from '#lib/components/Road.svelte';
	import ElderTalk from '#lib/components/ElderTalk.svelte';
	import Film from '#lib/components/Film.svelte';
	import About from '#lib/components/About.svelte';
	import Branches from '#lib/components/Branches.svelte';
	import Shots from '#lib/components/Shots.svelte';
	import Questions from '#lib/components/Questions.svelte';
	import Rail from '#lib/components/Rail.svelte';
	import { site } from '#lib/site.ts';
	const stops: [string, string][] = [['sky', 'The sky'], ['about', 'What it is'], ['branches', 'Everything in it'], ['wind', 'The wind'], ['heroes', 'Heroes'], ['lands', 'Lands'], ['elders', 'Elders'], ['roots', 'Begin']];
</script>

<Head title="Windroot: carry the last seed through a world without wind" text="A pixel art action roguelite where the wind blows in eight directions and decides every fight. Sixteen heroes, ten lands, ten elders. Play it in your browser." />

<Rail {stops} />

<section class="hero" id="sky">
	<TitleScene />
	<div class="say">
		<h1><span class="sr">Windroot</span><img src="/art/logo.webp" alt="" width="1656" height="452" fetchpriority="high" /></h1>
		<p>The wind has stopped. The World Tree has one seed left, and it is in your hand.</p>
		<div class="go">
			<a class="plank" href="/play">Play in your browser</a>
			{#if site.trailer || site.gameplay}<a class="plank quiet" href="/trailers">Watch the trailer</a>{:else}<a class="plank quiet" href="/story">Read the story</a>{/if}
		</div>
		<img class="twig pixel" src="/art/ui/branch.png" alt="" width="232" height="32" />
	</div>
</section>

<div id="about"><About /></div>

{#if site.trailer}
	<section class="film" aria-label="Trailer">
		<Film src={site.trailer.src} poster={site.trailer.poster} name="Official trailer" />
	</section>
{/if}

<div id="branches"><Branches /></div>
<div id="wind"><WindField /></div>
<div id="heroes"><HeroLine /></div>
<div id="lands"><Road /></div>
<div id="elders"><ElderTalk /></div>
<Shots />
<Questions />

<section class="root" id="roots" aria-labelledby="root-h">
	<div>
		<h2 id="root-h">The seed is waiting</h2>
		<p>The whole game runs in the browser, on a computer or a phone, with nothing to install. Your saves stay on your own device.</p>
		<div class="go"><a class="plank" href="/play">Play in your browser</a><a class="plank quiet" href="/download">{site.windows ? 'Get it for Android or Windows' : 'Get it for Android'}</a></div>
	</div>
	<div>
		<h3>Stuck, or only curious?</h3>
		<p>The wiki has every hero, land, creature, blessing and relic in the game. The story page tells how the wind was lost, and stops before it tells too much.</p>
		<p><a href="/wiki">Open the wiki</a> or <a href="/story">read the story</a>.</p>
	</div>
</section>

<style>
	.hero { position: relative; height: 100svh; min-height: 560px; max-height: 1300px; overflow: hidden; }
	.hero::after { content: ''; position: absolute; inset: 0; background: linear-gradient(90deg, #071a2bb3, #071a2b8c 28%, #071a2b40 44%, transparent 60%); }
	.say { position: absolute; left: var(--edge); top: 50%; translate: 0 -46%; width: min(46vw, 700px); z-index: 3; text-shadow: 0 2px 0 #0b1f22; }
	.say h1 img { width: 100%; height: auto; filter: drop-shadow(0 6px 0 #0b1f2288); }
	.say p { font-size: var(--s1); line-height: 1.35; max-width: 21em; margin: 1.5rem 0; color: #fff6dc; }
	.go { display: flex; flex-wrap: wrap; gap: 0.7rem 1rem; }
	.twig { width: 464px; height: auto; margin: 1.1rem 0 0 -14px; animation: grow 1.5s cubic-bezier(0.3, 0.7, 0.3, 1) 300ms both; }
	@keyframes grow { from { clip-path: inset(0 100% 0 0); } to { clip-path: inset(0 0 0 0); } }
	@media (prefers-reduced-motion: reduce) { .twig { animation: none; } }
	.film { background: #10251f; padding: clamp(2.5rem, 6vw, 5rem) var(--edge); }
	.film > :global(figure) { max-width: 1280px; margin: 0 auto; }
	.root { background: linear-gradient(#160f0c, #211610); padding: clamp(3rem, 7vw, 6rem) var(--edge); display: grid; grid-template-columns: 1.2fr 1fr; gap: 3rem 5rem; align-items: end; }
	.root h2 { margin-bottom: 1rem; }
	.root h3 { margin-bottom: 0.6rem; color: var(--gold); }
	.root .go { margin-top: 1.4rem; }
	@media (max-width: 900px) { .root { grid-template-columns: 1fr; } }
	@media (max-aspect-ratio: 1/1) {
		.hero::after { background: linear-gradient(#071a2bb3, transparent 34%, transparent 48%, #0b1f1c99 66%, #0b1f1ccc 92%); }
		.say { inset: 0; translate: none; width: auto; display: flex; flex-direction: column; justify-content: space-between; padding: 7.2rem var(--edge) 1.6rem; }
		.say h1 img { max-width: 560px; margin: 0 auto; }
		.say p { margin: auto auto 0.8rem 0; }
		.go { padding-right: 60px; }
		.twig { display: none; }
	}
</style>
