<script lang="ts">
	import Head from '#lib/components/Head.svelte';
	import { site } from '#lib/site.ts';
	let on = $state(false);
	let frame = $state<HTMLIFrameElement>();
	const keys = [['Move', 'W A S D', 'Left thumb, anywhere on the left half'], ['Aim', 'Mouse', 'Drag a skill button'], ['Attack', 'Left click', 'Large round button'], ['Two skills', 'Right click or Q, and E', 'The two buttons beside it'], ['Ultimate, once charged', 'R', 'The glowing button'], ['Dash, nothing can hurt you in it', 'Space', 'Dash button'], ['Choose the wind when Gale is full', 'G', 'Gale button'], ['Use, open, talk', 'F', 'Shows up when something is near']];
</script>

<Head title="Play Windroot in your browser" text="Play the whole game in your browser, on a computer, phone or tablet. Nothing to install." picture="/art/share.jpg" />

<div class={['table', { on }]}>
	{#if on}
		<iframe bind:this={frame} src={site.play} title="Windroot, the game" allow="fullscreen; autoplay; gamepad; screen-wake-lock" allowfullscreen onload={() => frame?.focus()}></iframe>
	{:else}
		<img class="pixel" src="/art/lands/tree4.webp" alt="" width="900" height="270" />
		<div class="ask">
			<h1>Play Windroot</h1>
			<p>The first time, your browser fetches about 95 MB. After that it starts from your own device.</p>
			<button class="plank big desk" onclick={() => (on = true)}>Start here</button>
			<a class="plank big hand" href={site.play}>Start</a>
			<p class="alt desk"><a href={site.play}>Open it in a full window instead</a></p>
			<p class="alt hand">Hold your phone sideways.</p>
		</div>
	{/if}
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
	.table { position: relative; background: #081214; height: min(calc(100svh - 5rem), 56.25vw); min-height: 440px; display: grid; place-items: center; overflow: hidden; }
	iframe { width: 100%; height: 100%; border: 0; display: block; }
	.table.on { max-width: calc((100svh - 5rem) * 16 / 9); margin: 0 auto; min-height: 0; }
	img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 64% 60%; }
	.table:not(.on)::after { content: ''; position: absolute; inset: 0; background: #07161ab0; }
	.ask { position: relative; z-index: 1; text-align: center; padding: 2rem 1.2rem; text-shadow: 0 2px 0 #000a; }
	.ask p { margin: 1rem auto 1.3rem; max-width: 30em; }
	.big { font-size: 1.9rem; padding: 0.9rem 2.6rem 1rem; }
	.hand { display: none; }
	@media (pointer: coarse) { .desk { display: none; } .hand { display: inline-flex; } p.hand { display: block; } }
	.under { display: grid; grid-template-columns: 1.4fr 1fr; gap: 3rem 4.5rem; padding: clamp(2.5rem, 6vw, 5rem) var(--edge); }
	h2 { font-size: var(--s2); margin-bottom: 1rem; }
	table { border-collapse: collapse; width: 100%; margin-bottom: 1.2rem; }
	th, td { text-align: left; vertical-align: top; padding: 0.6rem 1rem 0.6rem 0; border-bottom: 1px solid #2b4f4c; }
	thead th { color: var(--gust); font-family: var(--head); }
	@media (max-width: 900px) { .under { grid-template-columns: 1fr; } }
	@media (max-width: 560px) { th, td { font-size: 1.08rem; padding-right: 0.7rem; } }
</style>
