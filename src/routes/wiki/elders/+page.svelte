<script lang="ts">
	import { resolve } from '$app/paths';
	import Secret from '#lib/wiki/Secret.svelte';
	import Sprite from '#lib/wiki/Sprite.svelte';
	import Vignette from '#lib/wiki/Vignette.svelte';
	import { tint } from '#lib/wiki/words.ts';
	import type { PageProps } from './$types';
	let { data }: PageProps = $props();
	const open = $derived(data.elders.filter((e) => !e.land.secret));
	const hidden = $derived(data.elders.filter((e) => e.land.secret));
</script>

<svelte:head>
	<title>Elders | Windroot wiki</title>
	<meta name="description" content="The elders of Windroot: old trees and stranger things, one at the end of every land. What they say when you meet, and the breath each one leaves in the seed." />
</svelte:head>

{#snippet elder(e: (typeof data.elders)[number], i: number)}
	<li style={tint(e.land.colors)}>
		<a href={resolve('/wiki/elders/[id]', { id: e.id })}>
			<Vignette land={e.land.id} at={(i * 37) % 80 + 10}><Sprite src="/art/elders/{e.id}.webp" w={144} h={144} frames={8} cols={12} rows={2} scale={1} seconds={1.6} /></Vignette>
			<span class="name">{e.name}</span>
		</a>
		<p class="soft">{e.land.name}</p>
		<p class="first">“{e.first}”</p>
	</li>
{/snippet}

<h1>Elders</h1>
<p class="lead">One waits at the end of every land. They speak before they fight. Each one you beat gives the seed a breath, and the breath gives you a small power until the run ends.</p>

<ul>{#each open as e, i (e.id)}{@render elder(e, i)}{/each}</ul>
<Secret><ul>{#each hidden as e, i (e.id)}{@render elder(e, i + 5)}{/each}</ul></Secret>

<style>
	ul { list-style: none; margin: 1.6rem 0 0; padding: 0; display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 15.5rem), 1fr)); gap: 1.8rem 1.8rem; }
	a { display: block; text-decoration: none; }
	a :global(.window) { height: 172px; border-bottom: 6px solid var(--l1); margin-bottom: 0.6rem; }
	a:hover :global(.window) { border-color: var(--wax); }
	.name { font: 700 1.45rem / 1.1 var(--head); }
	a:hover .name { text-decoration: underline; text-underline-offset: 0.15em; }
	p { margin: 0.2rem 0 0; line-height: 1.4; }
	.lead { margin-top: 0.8rem; }
	.first { font-style: italic; }
</style>
