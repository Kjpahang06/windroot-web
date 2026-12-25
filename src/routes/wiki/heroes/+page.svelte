<script lang="ts">
	import { resolve } from '$app/paths';
	import Sprite from '#lib/wiki/Sprite.svelte';
	import type { PageProps } from './$types';
	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>Heroes | Windroot wiki</title>
	<meta name="description" content="All {data.heroes.length} heroes of Windroot: how each one fights, their skills and ultimate, and what it costs to wake them." />
</svelte:head>

<h1>Heroes</h1>
<p class="lead">Sixteen people who can carry the seed. One is awake from the start. You wake the others at the World Tree with Rootlight, which you keep even when a run ends badly.</p>

<ul>
	{#each data.heroes as h, i (h.id)}
		<li>
			<a href={resolve('/wiki/heroes/[id]', { id: h.id })}>
				<span class="stand"><Sprite src="/art/heroes/{h.id}-s.webp" w={64} h={64} frames={12} cols={12} rows={5} row={1} scale={3} seconds={0.9} play="hover" lazy={i > 7} /></span>
				<span class="name">{h.name}</span>
			</a>
			<p class="role">{h.role} / {h.cost ? `${h.cost} Rootlight` : 'awake from the start'}</p>
			<p>{h.summary}</p>
		</li>
	{/each}
</ul>

<style>
	ul { list-style: none; margin: 1.6rem 0 0; padding: 0; display: grid; grid-template-columns: repeat(auto-fill, minmax(15rem, 1fr)); gap: 1.8rem 2rem; }
	a { display: block; text-decoration: none; }
	.stand { display: block; height: 156px; overflow: hidden; border-bottom: 6px solid var(--moss); margin-bottom: 0.7rem; }
	.stand :global(.sprite) { margin: -2px 0 0 -20px; }
	a:hover .stand { border-color: var(--wax); }
	.name { font: 700 1.55rem / 1.1 var(--head); text-decoration: underline; text-decoration-color: transparent; text-underline-offset: 0.15em; }
	a:hover .name { text-decoration-color: currentColor; }
	p { margin: 0.2rem 0 0; line-height: 1.4; }
	.role { font-style: italic; color: var(--ink-soft); }
	@media (max-width: 34rem) {
		ul { gap: 1.1rem; }
		li { display: grid; grid-template-columns: 96px minmax(0, 1fr); grid-template-rows: auto auto 1fr; column-gap: 1rem; }
		a { display: contents; }
		.stand { grid-row: 1 / 4; height: 156px; margin: 0; }
		.stand :global(.sprite) { margin: -2px 0 0 -48px; }
	}
</style>
