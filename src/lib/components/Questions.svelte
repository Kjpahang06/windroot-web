<script lang="ts">
	import { site } from '#lib/site.ts';

	// Answers unfold instead of popping open. Several can stay open: closing one by itself would pull the row you clicked away.
	const running = new WeakMap<HTMLDetailsElement, Animation>();
	function fold(e: MouseEvent) {
		const row = (e.target as Element).closest('summary')?.parentElement as HTMLDetailsElement | undefined;
		const answer = row?.querySelector<HTMLElement>('.a');
		if (!row || !answer || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		e.preventDefault();
		const from = row.open ? answer.offsetHeight : 0;
		running.get(row)?.cancel();
		const opening = !row.open || row.classList.contains('shutting');
		row.open = true;
		row.classList.toggle('shutting', !opening);
		const to = opening ? answer.scrollHeight : 0;
		const run = answer.animate({ height: [from + 'px', to + 'px'], opacity: opening ? [from ? 1 : 0, 1] : [1, 0] }, { duration: 280, easing: 'cubic-bezier(0.3, 0.7, 0.2, 1)', fill: 'both' });
		running.set(row, run);
		run.onfinish = () => {
			if (!opening) row.open = false;
			row.classList.remove('shutting');
			run.cancel();
			running.delete(row);
		};
	}
</script>

<section aria-labelledby="ask-h">
	<h2 id="ask-h">Before you set out</h2>
	<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
	<div class="all" onclick={fold}>
		<details><summary>What do I do first?</summary><div class="a"><p>Start with Story and pick a hero that is awake. The first chapter sends you into the Whispering Canopy to find Old Bellows. If you would rather learn in peace, the Training Grove lets you try every hero against straw, and nothing there can be lost.</p></div></details>
		<details><summary>How long is a run?</summary><div class="a"><p>Four lands with an elder at the end of each. Your run is saved at every gate, so you can stop whenever you like and go on later.</p></div></details>
		<details><summary>What do I keep when I fall?</summary><div class="a"><p>Your Rootlight. Back at the World Tree it wakes new heroes and helps the Tree grow. Blessings, relics and gold stay behind with that run.</p></div></details>
		<details><summary>Can I play on my phone?</summary><div class="a"><p>Yes. Open the game in your phone's browser and turn the phone sideways.{#if site.apk} On Android you can also <a href="/download">download it</a> and play without a connection.{/if} The buttons can be made larger, moved and set up for the left hand.</p></div></details>
		<details><summary>Does it cost anything to play here?</summary><div class="a"><p>No. The browser version on this site is the whole game.</p></div></details>
		<details><summary>Where are my saves?</summary><div class="a"><p>On your own device, in this browser. Nobody else has them, which also means that nobody can bring them back if you clear the site data.</p></div></details>
		<details><summary>Can I make it easier to see?</summary><div class="a"><p>In Options you can change the colour of the warnings, calm the flashes and the screen shake, make the menus larger, slow the whole game down and change every key. The game speaks English, Filipino and Spanish.</p></div></details>
	</div>
</section>

<style>
	section { background: #2a1c13; padding: clamp(3rem, 7vw, 5.5rem) var(--edge); display: grid; grid-template-columns: minmax(14rem, 22rem) 1fr; gap: 2rem 4rem; }
	h2 { font-size: var(--s2); }
	details { border-bottom: 2px solid #5a3d28; }
	details:first-child { border-top: 2px solid #5a3d28; }
	summary { cursor: pointer; padding: 1rem 2.6rem 1.05rem 0; font: 700 var(--s1)/1.2 var(--head); position: relative; list-style: none; }
	summary::-webkit-details-marker { display: none; }
	summary::after { content: ''; position: absolute; right: 6px; top: 50%; width: 12px; height: 12px; margin-top: -9px; border: solid var(--gold); border-width: 0 4px 4px 0; rotate: 45deg; transition: rotate 280ms, margin 280ms; }
	details[open]:not(:global(.shutting)) summary::after { rotate: 225deg; margin-top: -2px; }
	summary:hover { color: #ffe3a6; }
	.a { overflow: hidden; }
	details p { margin: 0; padding: 0 2.6rem 1.3rem 0; }
	@media (max-width: 800px) { section { grid-template-columns: 1fr; } }
	@media (prefers-reduced-motion: reduce) { summary::after { transition: none; } }
</style>
