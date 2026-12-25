<script lang="ts">
	// Sixteen heroes in one long line. The one you pick steps up in close-up, in the land where they feel at home.
	import heroes from '#lib/data/heroes.json';
	import { fade } from 'svelte/transition';
	import { fetchAhead } from '#lib/loading.ts';
	import Sprite from './Sprite.svelte';
	const home: Record<string, string> = { galeblade: 'canopy', rootwarden: 'mangrove', cinderwitch: 'emberwood', skyshot: 'skyreach', sporecaller: 'blossom', hollowbard: 'ruins', gravetender: 'frostpine', mistfoot: 'skyreach', wildcaller: 'canopy', nightthorn: 'blossom', bloodbark: 'emberwood', hexbinder: 'caverns', mirrormoth: 'coast', blackbriar: 'ruins', windwright: 'dunes', foxglove: 'blossom' };
	let at = $state(0);
	let shut = $state(false);
	const h = $derived(heroes[at]);
	let line: HTMLDivElement;
	let box: HTMLElement;
	const quick = { duration: 260 };

	// the close-ups come before anyone asks for them
	$effect(() => {
		const eye = new IntersectionObserver(([e]) => { if (!e.isIntersecting) return; eye.disconnect(); fetchAhead(...heroes.map((x) => `/art/heroes/${x.id}.webp`), ...new Set(Object.values(home).map((l) => `/art/lands/${l}.webp`))); }, { rootMargin: '900px' });
		eye.observe(box);
		return () => eye.disconnect();
	});

	$effect(() => {
		let id = 0;
		const blink = () => { shut = true; id = window.setTimeout(() => { shut = false; id = window.setTimeout(blink, 2200 + Math.random() * 2800); }, 130); };
		id = window.setTimeout(blink, 1800);
		return () => clearTimeout(id);
	});
	function pick(i: number, focus = false) {
		at = (i + heroes.length) % heroes.length;
		const b = line.children[at] as HTMLElement;
		line.scrollTo({ left: b.offsetLeft - line.clientWidth / 2 + b.clientWidth / 2, behavior: 'smooth' });
		if (focus) b.focus({ preventScroll: true });
	}
	function key(e: KeyboardEvent) {
		if (e.key === 'ArrowRight') { e.preventDefault(); pick(at + 1, true); }
		if (e.key === 'ArrowLeft') { e.preventDefault(); pick(at - 1, true); }
	}
</script>

<section aria-labelledby="heroes-h" style="--c:{h.color}" bind:this={box}>
	<div class="lands" aria-hidden="true">
		{#key home[h.id]}<div class="land pixel" style="background-image:url(/art/lands/{home[h.id]}.webp)" transition:fade={{ duration: 420 }}></div>{/key}
	</div>
	<div class="stage">
		<div class="who pixel" aria-hidden="true">
			{#key h.id}<div transition:fade={quick}><Sprite src="/art/heroes/{h.id}.webp" w={112} h={104} frames={8} rows={2} row={shut ? 1 : 0} scale={5} seconds={1.6} /></div>{/key}
		</div>
		<div class="words">
			<h2 id="heroes-h">Sixteen carriers</h2>
			<p class="sr" aria-live="polite">{h.name}</p>
			<!-- all sixteen lie on top of each other, so the longest one sets the height and nothing below moves -->
			<div class="stack">
				{#each heroes as x, i (x.id)}
					<div class={{ on: i === at }} style="--c:{x.color}">
						<h3>{x.name} <small>{x.role}</small></h3>
						<p class="person">{x.person}.</p>
						<p>{x.how}</p>
						<ul class="skills">
							{#each x.skills as s, n (s)}<li><img class="pixel" src="/art/skills/{x.id}-{n + 1}.webp" alt="" width="84" height="84" loading="lazy" /><span>{s}</span></li>{/each}
						</ul>
						<a class="more" href="/wiki/heroes/{x.id}">Read about {x.name}</a>
					</div>
				{/each}
			</div>
		</div>
	</div>
	<!-- svelte-ignore a11y_interactive_supports_focus -->
	<div class="line" bind:this={line} role="tablist" aria-label="Heroes" onkeydown={key}>
		{#each heroes as x, i (x.id)}
			<button role="tab" aria-selected={i === at} tabindex={i === at ? 0 : -1} aria-label={x.name} onclick={() => pick(i)}>
				<Sprite src="/art/heroes/{x.id}-s.webp" w={64} frames={i === at ? 12 : 8} cols={12} rows={5} row={i === at ? 1 : 0} scale={2} seconds={i === at ? 0.8 : 1.5} still={false} />
			</button>
		{/each}
	</div>
</section>

<style>
	section { position: relative; background: #10251f; overflow: hidden; isolation: isolate; }
	.lands { position: absolute; inset: 0; z-index: -1; }
	.land { position: absolute; inset: 0; background-size: cover; background-position: 50% 100%; }
	.lands::after { content: ''; position: absolute; inset: 0; background: linear-gradient(90deg, #0a1c1c00 35%, #0a1c1cc7 72%), linear-gradient(#0a1c1c00 70%, #0a1c1ce6); }
	.stage { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 34rem); align-items: end; gap: 2rem; padding: clamp(3rem, 7vw, 5.5rem) var(--edge) 0; min-height: 600px; }
	.who { justify-self: center; margin-bottom: -1px; display: grid; }
	.who > div { grid-area: 1 / 1; line-height: 0; }
	.stack { display: grid; }
	.stack > div { grid-area: 1 / 1; opacity: 0; visibility: hidden; transition: opacity 260ms, visibility 260ms; }
	.stack > .on { opacity: 1; visibility: visible; }
	.words { padding-bottom: 2rem; text-shadow: 0 2px 0 #0009; }
	h2 { margin-bottom: 1.4rem; }
	h3 { font-size: var(--s2); color: var(--c); }
	h3 small { font: italic 400 1.25rem/1 var(--body); color: #e8dcb8; margin-left: 0.4rem; }
	.person { font-style: italic; margin-bottom: 0.7em; }
	.skills { list-style: none; display: flex; flex-wrap: wrap; gap: 0.6rem 1.3rem; margin: 1.1rem 0; padding: 0; }
	.skills li { display: flex; align-items: center; gap: 0.55rem; font-weight: 700; line-height: 1.1; }
	.skills img { width: 42px; height: 42px; image-rendering: auto; }
	.more { font-weight: 700; display: inline-block; padding: 0.5rem 0; }
	.line { display: flex; overflow-x: auto; background: linear-gradient(#0000 62%, #1f3d22 62% 65%, #16301b 65%); padding: 0 calc(var(--edge) - 1rem) 0.8rem; scrollbar-color: #7ea35c #16301b; position: relative; }
	button { background: none; border: 0; padding: 0; min-width: 0; flex: 1 0 82px; height: 128px; display: grid; place-items: end center; opacity: 0.8; overflow: hidden; }
	button :global(.sprite) { margin: 0 -23px; }
	button:hover { opacity: 1; }
	button { transition: opacity 200ms; }
	button[aria-selected='true'] { opacity: 1; background: radial-gradient(ellipse 45% 14% at 50% 82%, color-mix(in srgb, var(--c) 70%, transparent), transparent); }
	@media (max-width: 860px) {
		.lands::after { background: linear-gradient(#0a1c1ca6, #0a1c1c59 55%, #0a1c1cd9 92%); }
		.stage { grid-template-columns: 1fr; gap: 0; padding-top: 2.6rem; min-height: 0; }
		.who { order: 2; }
		.who :global(.sprite) { zoom: 0.6; }
		.words { padding-bottom: 0; }
	}
</style>
