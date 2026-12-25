<script lang="ts">
	// The talk before a fight, as it is in the game.
	import elders from '#lib/data/elders.json';
	import heroes from '#lib/data/heroes.json';
	import lands from '#lib/data/lands.json';
	import { fade } from 'svelte/transition';
	import { fetchAhead } from '#lib/loading.ts';
	import Sprite from './Sprite.svelte';
	const pairs = [['bellows', 'galeblade'], ['scorch', 'cinderwitch'], ['hoar', 'gravetender'], ['serpent', 'mirrormoth'], ['ophelle', 'foxglove'], ['miller', 'windwright']];
	let p = $state(0), n = $state(0), shown = $state(999);
	const e = $derived(elders.find((x) => x.id === pairs[p][0])!), h = $derived(heroes.find((x) => x.id === pairs[p][1])!), l = $derived(lands.find((x) => x.id === e.land)!);
	const lines = $derived([[e.name, e.first, 0], [h.name, h.answers[p % 2], 1], [e.name, e.always, 0]] as [string, string, number][]);
	const now = $derived(lines[n]);
	// every line there is, unseen: the longest one sets the height of the page
	const every = pairs.flatMap(([a, b], i) => { const x = elders.find((q) => q.id === a)!, y = heroes.find((q) => q.id === b)!; return [x.first, y.answers[i % 2], x.always]; });
	let box: HTMLElement;
	$effect(() => {
		const eye = new IntersectionObserver(([q]) => { if (!q.isIntersecting) return; eye.disconnect(); fetchAhead(...pairs.flatMap(([a, b]) => [`/art/elders/${a}.webp`, `/art/heroes/${b}.webp`, `/art/lands/${elders.find((x) => x.id === a)!.land}.webp`])); }, { rootMargin: '900px' });
		eye.observe(box);
		return () => eye.disconnect();
	});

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

<section aria-labelledby="talk-h" bind:this={box}>
	<div class="lands" aria-hidden="true">{#key l.id}<div class="land pixel" style="background-image:url(/art/lands/{l.id}.webp)" transition:fade={{ duration: 420 }}></div>{/key}</div>
	<div class="top">
		<h2 id="talk-h">They will ask you to stop</h2>
		<p>The elders are the World Tree's own children. The Tree says they stole its breath. They have their own way of telling it.</p>
	</div>
	<div class="scene pixel" aria-hidden="true">
		<div class={['left', { quiet: now[2] === 1 }]}>{#key e.id}<div transition:fade={{ duration: 320 }}><Sprite src="/art/elders/{e.id}.webp" w={144} frames={8} cols={12} rows={2} scale={4} seconds={1.6} /></div>{/key}</div>
		<div class={['right', { quiet: now[2] === 0 }]}>{#key h.id}<div transition:fade={{ duration: 320 }}><Sprite src="/art/heroes/{h.id}.webp" w={112} h={104} frames={8} rows={2} scale={4} seconds={1.6} flip /></div>{/key}</div>
	</div>
	<button class={['page', { hero: now[2] === 1 }]} onclick={next} aria-live="polite">
		<span class="tag">{now[0]}</span>
		<span class="said"><span class="sr">{now[1]}</span><span aria-hidden="true">{now[1].slice(0, shown)}<i>{now[1].slice(shown)}</i></span>{#each every as x, i (i)}<span class="ghost" aria-hidden="true">{x}</span>{/each}</span>
		<span class="foot">{n < 2 ? 'Next' : 'Hear another elder'}</span>
	</button>
</section>

<style>
	section { position: relative; isolation: isolate; background: #0c1512; padding: clamp(3rem, 7vw, 5.5rem) var(--edge) 4rem; overflow: hidden; }
	.lands { position: absolute; inset: 0; z-index: -1; }
	.land { position: absolute; inset: 0; background-size: cover; background-position: 50% 90%; }
	.lands::after { content: ''; position: absolute; inset: 0; background: linear-gradient(#17120ff2, #0008 45%, #000a 75%, #160f0c); }
	.top { max-width: 44rem; text-shadow: 0 2px 0 #000a; }
	h2 { margin-bottom: 1rem; }
	.scene { display: flex; justify-content: space-between; align-items: end; max-width: 1080px; margin: -1rem auto 0; height: 440px; }
	.scene > div { transition: filter 260ms; display: grid; }
	.scene > div > div { grid-area: 1 / 1; line-height: 0; }
	.left { margin: 0 0 -62px -70px; }
	.right { margin-right: -30px; }
	.quiet { filter: brightness(0.5); }
	.page { position: relative; display: block; width: min(100%, 1080px); min-height: 170px; margin: 0 auto; text-align: left; border: 1px solid transparent; border-image: url(/art/ui/page.png) 54 fill / 54px / 0 stretch; image-rendering: pixelated; background: none; padding: 2.6rem 2.6rem 2.8rem; color: #35221a; font-size: 1.45rem; line-height: 1.4; }
	.tag { position: absolute; left: 2rem; top: -1.45rem; border: 1px solid transparent; border-image: url(/art/ui/plank-lit.png) 27 fill / 27px / 0 stretch; color: #fff3cf; font: 700 1.3rem/1 var(--head); padding: 0.95rem 1.4rem 1.05rem; }
	.hero .tag { left: auto; right: 2rem; }
	.foot { position: absolute; right: 4.4rem; bottom: 1.3rem; font-size: 1.02rem; color: #7b6240; }
	.page:hover .foot { color: var(--wax); text-decoration: underline; }
	.said { display: grid; max-width: 52ch; }
	.said > span:not(.sr) { grid-area: 1 / 1; }
	.said i { opacity: 0; font-style: inherit; }
	.ghost { visibility: hidden; }
	@media (max-width: 760px) {
		.scene { height: 270px; margin-top: 0.5rem; }
		.scene :global(.sprite) { zoom: 0.5; }
		.left { margin: 0 -70px -31px -44px; } .right { margin: 0 -22px 0 -20px; }
		.page { font-size: 1.25rem; min-height: 210px; padding: 2.1rem 1.2rem 2.6rem; }
		.tag { left: 1rem; font-size: 1.1rem; } .hero .tag { right: 1rem; }
	}
</style>
