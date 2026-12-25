<script lang="ts">
	import { site } from '#lib/site.ts';
</script>

<section aria-labelledby="ask-h">
	<h2 id="ask-h">Before you set out</h2>
	<div class="all">
		<details><summary>What do I do first?</summary><p>Start with Story and pick a hero that is awake. The first chapter sends you into the Whispering Canopy to find Old Bellows. If you would rather learn in peace, the Training Grove lets you try every hero against straw, and nothing there can be lost.</p></details>
		<details><summary>How long is a run?</summary><p>Four lands with an elder at the end of each. Your run is saved at every gate, so you can stop whenever you like and go on later.</p></details>
		<details><summary>What do I keep when I fall?</summary><p>Your Rootlight. Back at the World Tree it wakes new heroes and helps the Tree grow. Blessings, relics and gold stay behind with that run.</p></details>
		<details><summary>Can I play on my phone?</summary><p>Yes. Open the game in your phone's browser and turn the phone sideways.{#if site.apk} On Android you can also <a href="/download">download it</a> and play without a connection.{/if} The buttons can be made larger, moved and set up for the left hand.</p></details>
		<details><summary>Does it cost anything to play here?</summary><p>No. The browser version on this site is the whole game.</p></details>
		<details><summary>Where are my saves?</summary><p>On your own device, in this browser. Nobody else has them, which also means that nobody can bring them back if you clear the site data.</p></details>
		<details><summary>Can I make it easier to see?</summary><p>In Options you can change the colour of the warnings, calm the flashes and the screen shake, make the menus larger, slow the whole game down and change every key. The game speaks English, Filipino and Spanish.</p></details>
	</div>
</section>

<style>
	section { background: #2a1c13; padding: clamp(3rem, 7vw, 5.5rem) var(--edge); display: grid; grid-template-columns: minmax(14rem, 22rem) 1fr; gap: 2rem 4rem; }
	h2 { font-size: var(--s2); }
	details { border-bottom: 2px solid #5a3d28; }
	details:first-child { border-top: 2px solid #5a3d28; }
	summary { cursor: pointer; padding: 1rem 2.6rem 1.05rem 0; font: 700 var(--s1)/1.2 var(--head); position: relative; list-style: none; }
	summary::-webkit-details-marker { display: none; }
	summary::after { content: ''; position: absolute; right: 6px; top: 50%; width: 12px; height: 12px; margin-top: -9px; border: solid var(--gold); border-width: 0 4px 4px 0; rotate: 45deg; transition: rotate 200ms; }
	details[open] summary::after { rotate: 225deg; margin-top: -2px; }
	summary:hover { color: #ffe3a6; }
	details p { padding: 0 2.6rem 1.3rem 0; }
	@media (max-width: 800px) { section { grid-template-columns: 1fr; } }
</style>
