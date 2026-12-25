<script lang="ts">
	import Head from '#lib/components/Head.svelte';
	import Sprite from '#lib/components/Sprite.svelte';
	// The opening of the game, painting by painting, in its own words.
	const film = [
		{ land: 'tree4', mood: '', text: 'The wind used to belong to everyone. The World Tree breathed, and the world moved.' },
		{ land: 'ruins', mood: '', text: 'Mills turned. Sails filled. People tied ribbons on the low branches, and asked for one more year.' },
		{ land: 'canopy', mood: 'dusk', text: 'Then, one evening, the wind went down with the sun. In the morning it did not get up.' },
		{ land: 'skyreach', mood: 'night', text: 'Nine children of the Tree had stolen it. That is what the Tree said, and nobody else was awake to ask.' },
		{ land: 'tree0', mood: 'night', text: 'And you woke at its foot, with something small and warm in your hand.' }
	];
	const tree = ['You came back. Good. I was counting, and I had run out of numbers.', 'Do you hear it? No. Neither do I. That is what they took.', 'The seed weighs nothing. Carry it anyway. It gets heavier when you stop.', 'There were birds. I am almost sure there were birds.'];
</script>

<Head title="The story of Windroot" text="One evening the wind went down with the sun. In the morning it did not get up. How the story of Windroot begins." />

<h1 class="sr">The story of Windroot</h1>
{#each film as f, i (f.land)}
	<section class="shot {f.mood}">
		<div class="paint pixel" style="background-image:url(/art/lands/{f.land}.webp)" aria-hidden="true"></div>
		<p>{f.text}</p>
		{#if i === 4}<div class="seed pixel" aria-hidden="true"><img src="/art/bits/seed.webp" alt="" width="22" height="24" /></div>{/if}
	</section>
{/each}

<section class="talk">
	<div class="in">
		<h2>What the Tree says</h2>
		<p>It speaks when you come back from the road. Not always to you.</p>
		{#each tree as t (t)}<blockquote>{t}</blockquote>{/each}
	</div>
</section>

<section class="play">
	<div class="in">
		<div class="walk pixel" aria-hidden="true"><Sprite src="/art/heroes/galeblade-s.webp" w={64} frames={12} cols={12} rows={5} row={1} scale={3} seconds={0.8} /></div>
		<h2>The rest is yours to walk</h2>
		<p>The story mode has eleven chapters. In each one you meet someone on the road, decide something, and come to an elder who asks you to turn round. What you decide is remembered. There are two ways for it to end.</p>
		<p>Every one of the sixteen heroes has a memory of their own as well. It comes back in pieces, the more you walk with them.</p>
		<a class="plank" href="/play">Begin the story</a>
	</div>
</section>

<style>
	.shot { position: relative; height: 100svh; min-height: 480px; display: grid; align-content: end; padding: 0 var(--edge) clamp(3rem, 12vh, 8rem); overflow: hidden; background: #0c1512; isolation: isolate; }
	.shot:first-of-type { height: calc(100svh - var(--bar)); }
	@media (max-width: 640px) { .shot:first-of-type { height: calc(100svh - var(--bar)); } }
	.paint { position: absolute; inset: 0; background-size: cover; background-position: 62% 100%; z-index: -1; }
	.paint::after { content: ''; position: absolute; inset: 0; background: linear-gradient(#0000 40%, #060d10e0); }
	.dusk .paint::after { background: linear-gradient(#57305e70, #a0482c50 45%, #0d0a14ea); }
	.night .paint::after { background: linear-gradient(#070d26cc, #0d1636a8 45%, #050812f2); }
	.shot p { font-size: clamp(1.5rem, 1rem + 2.3vw, 2.7rem); line-height: 1.25; max-width: 24em; text-shadow: 0 3px 0 #000a; margin: 0; text-wrap: balance; }
	.shot:nth-of-type(even) p { justify-self: end; max-width: 20em; }
	.seed { position: absolute; left: 50%; top: 42%; }
	.seed::before { content: ''; position: absolute; inset: -70px; background: radial-gradient(#8effdcaa, transparent 65%); }
	.seed img { width: 66px; height: 72px; position: relative; }
	.talk { background: #0a1512; padding: clamp(4rem, 10vw, 8rem) var(--edge); }
	.in { max-width: 46rem; margin: 0 auto; }
	h2 { margin-bottom: 1rem; }
	blockquote { margin: 2.4rem 0 0; font-style: italic; font-size: clamp(1.4rem, 1.1rem + 1vw, 1.9rem); line-height: 1.35; color: #ffe3a6; }
	blockquote:nth-of-type(even) { margin-left: clamp(0rem, 8vw, 7rem); }
	.play { background: linear-gradient(#0a1512, #17261b 60%, #160f0c); padding: 3rem var(--edge) clamp(4rem, 9vw, 7rem); }
	.walk { margin-left: -56px; }
	.plank { margin-top: 1rem; }
</style>
