<script lang="ts">
	import Head from '#lib/components/Head.svelte';
	import Sprite from '#lib/components/Sprite.svelte';
	import { site } from '#lib/site.ts';
	let on = $state(false);
	let here = $state(false); // the page of the game has arrived in the frame
	let table = $state<HTMLDivElement>();
	let frame = $state<HTMLIFrameElement>();
	function start() { on = true; table?.focus({ preventScroll: true }); }
	// The whole screen for the game, begun if it is not running yet. An iPhone cannot do this for a part of a page, so there the game opens on its own.
	async function full() {
		if (!table?.requestFullscreen) { location.href = site.play; return; }
		if (!on) start();
		await table.requestFullscreen().catch(() => { location.href = site.play; });
		frame?.focus();
	}
	const keys = [['Move', 'W A S D', 'Left thumb, anywhere on the left half'], ['Aim', 'Mouse', 'Drag a skill button'], ['Attack', 'Left click', 'Large round button'], ['Two skills', 'Right click (or Q) / E', 'The two buttons beside it'], ['Ultimate / once charged', 'R', 'The glowing button'], ['Dash / nothing can hurt you in it', 'Space', 'Dash button'], ['Choose the wind when Gale is full', 'G', 'Gale button'], ['Use / open / talk', 'F', 'Shows up when something is near']];
</script>

<Head title="Play Windroot in your browser" text="Play the whole game in your browser, on a computer, phone or tablet. Nothing to install." picture="/art/share.jpg" />

<!-- The box keeps its size from the painting to the running game. -->
<div class={['table', { on, here }]} bind:this={table} tabindex="-1">
	<img class="pixel" src="/art/lands/tree4.webp" alt="" width="900" height="270" />
	<div class="ask" inert={on}>
		<h1>Play Windroot</h1>
		<p>The first time, your browser fetches about 95 MB. After that it starts from your own device.</p>
		<button class="plank big desk" onclick={start}>Start here</button>
		<a class="plank big hand" href={site.play}>Start</a>
		<p class="alt desk"><a href={site.play}>Open it in a full window instead</a></p>
		<p class="alt hand">Hold your phone sideways.</p>
	</div>
	<div class="wait" role="status">
		{#if on && !here}
			<div class="pixel" aria-hidden="true"><Sprite src="/art/heroes/galeblade-s.webp" w={64} frames={12} cols={12} rows={5} row={1} scale={3} seconds={0.8} /></div>
			<p>Walking to the Tree</p>
		{/if}
	</div>
	{#if on}
		<iframe bind:this={frame} src={site.play} title="Windroot, the game" allow="fullscreen; autoplay; gamepad; screen-wake-lock" onload={() => { here = true; frame?.focus(); }}></iframe>
	{/if}
</div>

<div class="bar">
	<button class="plank small" onclick={full}>Full screen</button>
	<a class="plank small quiet" href={site.play} target="_blank" rel="noopener">Open in a new tab</a>
	<p class="desk">Press Esc to leave the full screen.</p>
</div>

<div class="under">
	<section>
		<h2>Controls</h2>
		<table>
			<thead><tr><th scope="col">What</th><th scope="col">Keyboard and mouse</th><th scope="col">Touch</th></tr></thead>
			<tbody>{#each keys as [a, b, c] (a)}<tr><th scope="row">{a}</th><td>{b}</td><td>{c}</td></tr>{/each}</tbody>
		</table>
		<p>A gamepad works too. You can change every key in Options.</p>
	</section>
	<section>
		<h2>If it does not start</h2>
		<p>Use a recent Chrome, Edge, Firefox or Safari. On a computer, close other heavy tabs. On an older phone, the <a href="/download">Android version</a> runs better than the browser.</p>
		<p>Saves are kept by your browser, on this device only. Clearing the site data deletes them.</p>
		<p>New here? Begin with Story, and pick any hero that is awake. The <a href="/wiki">wiki</a> explains the rest.</p>
	</section>
</div>

<style>
	.table { position: relative; background: #081214; height: min(calc(100svh - var(--bar)), 56.25vw); min-height: 440px; display: grid; place-items: center; overflow: hidden; }
	.table:focus { outline: 0; }
	.table > * { grid-area: 1 / 1; }
	iframe { position: absolute; inset: 0; margin: 0 auto; width: 100%; max-width: calc(max(100svh - var(--bar), 440px) * 16 / 9); height: 100%; border: 0; display: block; background: #081214; opacity: 0; transition: opacity 350ms; }
	.here iframe { opacity: 1; }
	img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 64% 60%; }
	.table::after { content: ''; position: absolute; inset: 0; background: #07161ab0; pointer-events: none; transition: background 350ms; }
	.table.on::after { background: #07161ae0; }
	iframe, .ask, .wait { z-index: 1; }
	.ask, .wait { position: relative; text-align: center; padding: 2rem 1.2rem; text-shadow: 0 2px 0 #000a; transition: opacity 220ms, visibility 220ms; }
	.on .ask { opacity: 0; visibility: hidden; }
	.wait { opacity: 0; display: grid; justify-items: center; font: 700 var(--s1) / 1.2 var(--head); pointer-events: none; }
	.wait p { margin: -1.2rem 0 0; }
	.on:not(.here) .wait { opacity: 1; transition-delay: 180ms; }
	.ask p { margin: 1rem auto 1.3rem; max-width: 30em; }
	.big { font-size: 1.9rem; padding: 0.9rem 2.6rem 1rem; }
	.hand { display: none; }
	@media (pointer: coarse) { .desk { display: none; } .hand { display: inline-flex; } p.hand { display: block; } }
	.table:fullscreen { height: 100%; min-height: 0; }
	.table:fullscreen iframe { max-width: none; }
	.bar { display: flex; flex-wrap: wrap; align-items: center; gap: 0.9rem 1.2rem; padding: 1.4rem var(--edge); border-bottom: 1px solid #2b4f4c; }
	.bar p { margin: 0; opacity: 0.8; }
	.under { display: grid; grid-template-columns: 1.4fr 1fr; gap: 3rem 4.5rem; padding: clamp(2.2rem, 5vw, 4rem) var(--edge) clamp(2.5rem, 6vw, 5rem); }
	h2 { font-size: var(--s2); margin-bottom: 1rem; }
	table { border-collapse: collapse; width: 100%; margin-bottom: 1.2rem; }
	th, td { text-align: left; vertical-align: top; padding: 0.6rem 1rem 0.6rem 0; border-bottom: 1px solid #2b4f4c; }
	thead th { color: var(--gust); font-family: var(--head); }
	@media (max-width: 900px) { .under { grid-template-columns: 1fr; } }
	@media (prefers-reduced-motion: reduce) { iframe, .ask, .wait, .table::after { transition: none; } }
	@media (max-width: 560px) { th, td { font-size: 1.08rem; padding-right: 0.7rem; } }
</style>
