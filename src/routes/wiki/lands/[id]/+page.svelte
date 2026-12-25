<script lang="ts">
	import { resolve } from '$app/paths';
	import Creatures from '#lib/wiki/Creatures.svelte';
	import Sprite from '#lib/wiki/Sprite.svelte';
	import Vignette from '#lib/wiki/Vignette.svelte';
	import { secretHint, step, tint } from '#lib/wiki/words.ts';
	import type { PageProps } from './$types';
	let { data }: PageProps = $props();
	const l = $derived(data.land);
	const other = $derived(data.others.map((o) => o.name).join(' or '));
</script>

<svelte:head>
	<title>{l.name} | Windroot wiki</title>
	<meta name="description" content="{l.name} in Windroot. {l.tagline}. Its creatures, and the elder who waits at the end: {l.elderName}." />
</svelte:head>

<div class="land" style={tint(l.colors)}>
	<div class="view pixel"><img src="/art/lands/{l.id}.webp" alt="A painting of the {l.name}" width="640" height="270" /></div>
	<h1>{l.name}</h1>
	<p class="lead">{l.tagline}.</p>
	<p class="soft">{l.secret ? secretHint : `The ${step[l.stage].toLowerCase()} land of a run. The fork offers it beside ${other}.`}</p>
	<p class="words">{l.text}</p>

	<h2>Who lives here</h2>
	<Creatures list={l.creatures} land={l.id} />

	<h2>The elder at the end</h2>
	<a class="elder" href={resolve('/wiki/elders/[id]', { id: data.elder.id })}>
		<Vignette land={l.id} at={35} class="tall"><Sprite src="/art/elders/{data.elder.id}.webp" w={144} h={144} frames={8} cols={12} rows={2} scale={1} seconds={1.6} /></Vignette>
		<span>
			<span class="name">{data.elder.name}</span>
			<span class="first">“{data.elder.first}”</span>
		</span>
	</a>

	{#if data.before || data.after}
		<nav class="turn" aria-label="Other lands">
			{#if data.before}<a href={resolve('/wiki/lands/[id]', { id: data.before.id })}><span class="sr">Previous land: </span>{data.before.name}</a>{/if}
			{#if data.after}<a href={resolve('/wiki/lands/[id]', { id: data.after.id })}><span class="sr">Next land: </span>{data.after.name}</a>{/if}
		</nav>
	{/if}
</div>

<style>
	.view { position: relative; height: 240px; overflow: hidden; margin: calc(-1 * clamp(1.4rem, 4vw, 3.2rem)) calc(-1 * clamp(1rem, 4.4vw, 3.6rem)) 1.8rem; border-bottom: 6px solid var(--l1); background: var(--l0); }
	.view img { position: absolute; left: 50%; bottom: -30px; translate: -50% 0; max-width: none; }
	@media (min-width: 40rem) { .view { height: 380px; } .view img { width: 1280px; height: 540px; bottom: -104px; } }
	.words { margin-top: 1.4rem; padding-left: 1.2rem; border-left: 6px solid var(--l1); }
	.elder { display: grid; grid-template-columns: 220px minmax(0, 1fr); gap: 1.6rem; align-items: center; text-decoration: none; }
	.elder :global(.tall) { height: 176px; border-bottom: 6px solid var(--l1); }
	.elder:hover .name { text-decoration: underline; text-underline-offset: 0.15em; }
	.name { display: block; font: 700 1.7rem / 1.1 var(--head); }
	.first { display: block; margin-top: 0.4rem; color: var(--ink); font-style: italic; font-size: 1.3rem; line-height: 1.35; }
	@media (max-width: 40rem) { .elder { grid-template-columns: minmax(0, 1fr); gap: 0.8rem; } }
</style>
