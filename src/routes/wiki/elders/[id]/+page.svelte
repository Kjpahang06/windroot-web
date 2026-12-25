<script lang="ts">
	import { resolve } from '$app/paths';
	import Sprite from '#lib/wiki/Sprite.svelte';
	import Vignette from '#lib/wiki/Vignette.svelte';
	import { tint } from '#lib/wiki/words.ts';
	import type { PageProps } from './$types';
	let { data }: PageProps = $props();
	const e = $derived(data.elder);
</script>

<svelte:head>
	<title>{e.name} | Windroot wiki</title>
	<meta name="description" content="{e.name}, the elder of the {data.land.name} in Windroot: who they are, what they say, and the breath they leave in the seed." />
</svelte:head>

<div style={tint(data.land.colors)}>
	<div class="stage">
		<span class="near"><Vignette land={data.land.id} at={40} scale={2}><Sprite src="/art/elders/{e.id}.webp" w={144} h={144} frames={8} cols={12} rows={2} scale={2} seconds={1.6} alt={e.name} lazy={false} /></Vignette></span>
	</div>
	<h1>{e.name}</h1>
	<p class="where">At the end of <a href={resolve('/wiki/lands/[id]', { id: data.land.id })}>{data.land.name}</a>, with {e.hp} health</p>
	<p class="note">{e.note}</p>

	<h2>What they say</h2>
	<p class="quote">“{e.first}”</p>
	<p class="quote again">“{e.always}”</p>

	<h2>The breath they leave</h2>
	<p><b>{e.breath[0]}.</b> {e.breath[1]}, until the run ends.</p>

	<p class="soft">There is something this page leaves out. Beat them three times, and the Codex in the game tells you the rest.</p>

	{#if data.before || data.after}
		<nav class="turn" aria-label="Other elders">
			{#if data.before}<a href={resolve('/wiki/elders/[id]', { id: data.before.id })}><span class="sr">Previous elder: </span>{data.before.name}</a>{/if}
			{#if data.after}<a href={resolve('/wiki/elders/[id]', { id: data.after.id })}><span class="sr">Next elder: </span>{data.after.name}</a>{/if}
		</nav>
	{/if}
</div>

<style>
	.stage { margin: calc(-1 * clamp(1.4rem, 4vw, 3.2rem)) calc(-1 * clamp(1rem, 4.4vw, 3.6rem)) 1.8rem; }
	.stage :global(.window) { height: 360px; border-bottom: 6px solid var(--l1); }
	.where { margin: 0.4rem 0 1.4rem; }
	.note { font-size: 1.3rem; line-height: 1.5; }
	.again { margin-top: 0.7rem; }
	.soft { margin-top: 2.2rem; }
</style>
