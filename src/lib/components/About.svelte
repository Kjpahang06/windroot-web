<script lang="ts">
	// What the game is, for someone who has never heard of it. Written on a page from the game's own book.
	import { site } from '#lib/site.ts';
	const on = $derived(['Browser', site.apk && 'Android', site.windows && 'Windows'].filter(Boolean).join('\u00a0/ '));
</script>

<section aria-labelledby="about-h">
	<div class="page">
		<div class="words">
			<h2 id="about-h">What is Windroot?</h2>
			<p class="first">Windroot is a pixel art action roguelite. The world has lost its wind, and the World Tree gives you its last seed. You carry it through four wild lands, past the elders who are said to have taken the wind, and home again.</p>
			<p>You fight in real time, seen from above, and the wind fights too. It blows in eight directions and turns in the middle of a battle. It bends arrows, carries fire and makes you faster or slower, so where you stand matters as much as what you hit.</p>
			<p>Pick one of sixteen heroes. Build them up on the way with blessings, relics and traits. When you fall, the run is over, but what you brought back makes the World Tree grow, and the next run begins a little stronger. If you would rather follow the tale, story mode tells it in eleven chapters.</p>
		</div>
		<dl>
			<div><dt>Kind of game</dt><dd>Action roguelite with a story mode</dd></div>
			<div><dt>Players</dt><dd>One</dd></div>
			<div><dt>Plays on</dt><dd>{on}</dd></div>
			<div><dt>Controls</dt><dd>Keyboard and mouse&nbsp;/ Controller&nbsp;/ Touch</dd></div>
			<div><dt>Languages</dt><dd>English&nbsp;/ Filipino&nbsp;/ Spanish</dd></div>
			<div><dt>Made by</dt><dd>Klynt James&nbsp;/ Pzytrix Studio</dd></div>
		</dl>
	</div>
</section>

<style>
	section { background: linear-gradient(#0f2a20, #10251f); padding: clamp(2.5rem, 6vw, 5rem) var(--edge); }
	.page { max-width: 1180px; margin: 0 auto; border: 1px solid transparent; border-image: url(/art/ui/page.png) 54 fill / 54px / 0 stretch; image-rendering: pixelated; color: #35221a; padding: clamp(2.6rem, 5vw, 3.8rem) clamp(1.7rem, 5vw, 4rem) clamp(2.8rem, 5vw, 4rem); display: grid; grid-template-columns: minmax(0, 1.9fr) minmax(0, 1fr); gap: 2rem clamp(2rem, 5vw, 4.5rem); align-items: start; }
	h2 { font-size: var(--s2); color: var(--wax); margin-bottom: 1rem; }
	.first { font-size: 1.42rem; line-height: 1.45; }
	dl { margin: 0.4rem 0 0; }
	dl div { padding: 0.65rem 0; border-top: 2px solid #c9b27a; }
	dl div:last-child { border-bottom: 2px solid #c9b27a; }
	dt { font: 700 1.05rem / 1.2 var(--head); color: #6b4a2c; }
	dd { margin: 0.1rem 0 0; line-height: 1.35; }
	@media (max-width: 820px) { .page { grid-template-columns: 1fr; } .first { font-size: 1.3rem; } }
</style>
