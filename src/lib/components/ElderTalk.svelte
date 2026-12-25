<script lang="ts">
	// The talk before a fight, as it is in the game.
	import elders from '#lib/data/elders.json';
	import heroes from '#lib/data/heroes.json';
	import lands from '#lib/data/lands.json';
	import Sprite from './Sprite.svelte';
	const pairs = [['bellows', 'galeblade'], ['scorch', 'cinderwitch'], ['hoar', 'gravetender'], ['serpent', 'mirrormoth'], ['ophelle', 'foxglove'], ['miller', 'windwright']];
	let p = $state(0), n = $state(0), shown = $state(999);
	const e = $derived(elders.find((x) => x.id === pairs[p][0])!), h = $derived(heroes.find((x) => x.id === pairs[p][1])!), l = $derived(lands.find((x) => x.id === e.land)!);
	const lines = $derived([[e.name, e.first, 0], [h.name, h.answers[p % 2], 1], [e.name, e.always, 0]] as [string, string, number][]);
	const now = $derived(lines[n]);

	$effect(() => {
		const all = now[1].length;
		if (matchMedia('(prefers-reduced-motion: reduce)').matches) { shown = all; return; }
		shown = 0;
		const id = setInterval(() => { shown += 1; if (shown >= all) clearInterval(id); }, 24);
		return () => clearInterval(id);
	});
	function next() {
		if (shown < now[1].length) { shown = now[1].length; return; }
		if (n < 2) n++; else { n = 0; p = (p + 1) % pairs.length; }
	}
</script>

<section aria-labelledby="talk-h">
	<div class="land pixel" style="background-image:url(/art/lands/{l.id}.webp)" aria-hidden="true"></div>
	<div class="top">
		<h2 id="talk-h">They will ask you to stop</h2>
		<p>The elders are the World Tree's own children. The Tree says they stole its breath. They have their own way of telling it.</p>
	</div>
	<div class="scene pixel" aria-hidden="true">
		<div class={['left', { quiet: now[2] === 1 }]}><Sprite src="/art/elders/{e.id}.webp" w={144} frames={8} cols={12} rows={2} scale={4} seconds={1.6} /></div>
		<div class={['right', { quiet: now[2] === 0 }]}><Sprite src="/art/heroes/{h.id}.webp" w={112} h={104} frames={8} rows={2} scale={4} seconds={1.6} flip /></div>
	</div>
	<button class={['page', { hero: now[2] === 1 }]} onclick={next} aria-live="polite">
		<span class="tag">{now[0]}</span>
		<span class="said"><span class="sr">{now[1]}</span><span aria-hidden="true">{now[1].slice(0, shown)}</span></span>
		<span class="foot">{n < 2 ? 'Next' : 'Hear another elder'}</span>
	</button>
</section>

<style>
	section { position: relative; isolation: isolate; background: #0c1512; padding: clamp(3rem, 7vw, 5.5rem) var(--edge) 4rem; overflow: hidden; }
	.land { position: absolute; inset: 0; background-size: cover; background-position: 50% 90%; z-index: -1; }
	.land::after { content: ''; position: absolute; inset: 0; background: linear-gradient(#17120ff2, #0008 45%, #000a 75%, #160f0c); }
	.top { max-width: 44rem; text-shadow: 0 2px 0 #000a; }
	h2 { margin-bottom: 1rem; }
	.scene { display: flex; justify-content: space-between; align-items: end; max-width: 1080px; margin: -1rem auto 0; height: 440px; }
	.scene > div { transition: filter 260ms; }
	.left { margin: 0 0 -62px -70px; }
	.right { margin-right: -30px; }
	.quiet { filter: brightness(0.5); }
	.page { position: relative; display: block; width: min(100%, 1080px); min-height: 170px; margin: 0 auto; text-align: left; border: 0; padding: 2.4rem 2.2rem 2.6rem; color: #35221a; background: #f0e6c9; box-shadow: 0 0 0 4px #3d261b, 0 0 0 7px #8f7a45, 0 0 0 10px #22301c, inset 0 0 0 5px #e0d2a8; font-size: 1.45rem; line-height: 1.4; }
	.tag { position: absolute; left: 2rem; top: -1.45rem; background: linear-gradient(#24665f, #17474a); color: #fff3cf; font: 700 1.3rem/1 var(--head); padding: 0.65rem 1.1rem 0.7rem; box-shadow: 0 0 0 3px #0b1f22, 0 0 0 5px #b98642; }
	.hero .tag { left: auto; right: 2rem; }
	.foot { position: absolute; right: 1.6rem; bottom: 0.7rem; font-size: 1.02rem; color: #7b6240; }
	.page:hover .foot { color: var(--wax); text-decoration: underline; }
	.said { display: block; max-width: 52ch; }
	@media (max-width: 760px) {
		.scene { height: 270px; margin-top: 0.5rem; }
		.scene :global(.sprite) { zoom: 0.5; }
		.left { margin: 0 -70px -31px -44px; } .right { margin: 0 -22px 0 -20px; }
		.page { font-size: 1.25rem; min-height: 210px; padding: 2.1rem 1.2rem 2.6rem; }
		.tag { left: 1rem; font-size: 1.1rem; } .hero .tag { right: 1rem; }
	}
</style>
