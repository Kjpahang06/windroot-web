<script lang="ts">
	import { resolve } from '$app/paths';
	import Secret from '#lib/wiki/Secret.svelte';
	import { step, tint } from '#lib/wiki/words.ts';
	import type { PageProps } from './$types';
	let { data }: PageProps = $props();
	const stops = $derived(step.map((name, i) => ({ name, lands: data.lands.filter((l) => l.stage === i && !l.secret) })));
	const hidden = $derived(data.lands.filter((l) => l.secret));
</script>

<svelte:head>
	<title>Lands | Windroot wiki</title>
	<meta name="description" content="The ten lands of Windroot in the order of the road, what each one does to a fight, and the elder who waits at its end." />
</svelte:head>

{#snippet land(l: (typeof data.lands)[number])}
	<li style={tint(l.colors)}>
		<a href={resolve('/wiki/lands/[id]', { id: l.id })}>
			<span class="view pixel"><img src="/art/lands/{l.id}.webp" alt="" width="640" height="270" loading="lazy" /></span>
			<span class="name">{l.name}</span>
		</a>
		<p>{l.tagline}.</p>
		<p class="soft">At the end waits {l.elderName}.</p>
	</li>
{/snippet}

<h1>Lands</h1>
<p class="lead">A run crosses four of them. At every fork you choose one way, and you will not see the other on that run.</p>

<ol class="road">
	{#each stops as s (s.name)}
		<li>
			<h2>The {s.name.toLowerCase()} land / {s.lands.length === 3 ? 'one of three' : 'one of two'}</h2>
			<ul>{#each s.lands as l (l.id)}{@render land(l)}{/each}</ul>
		</li>
	{/each}
</ol>

<Secret><ul>{#each hidden as l (l.id)}{@render land(l)}{/each}</ul></Secret>

<style>
	ol, ul { list-style: none; margin: 0; padding: 0; }
	ul { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 17rem), 1fr)); gap: 1.4rem 1.6rem; }
	a { display: block; text-decoration: none; }
	.view { position: relative; display: block; height: 200px; overflow: hidden; border-bottom: 6px solid var(--l1); background: var(--l0); }
	.view img { position: absolute; left: 50%; bottom: -48px; translate: -50% 0; max-width: none; }
	.name { display: inline-block; margin-top: 0.6rem; font: 700 1.55rem / 1.1 var(--head); }
	a:hover .name { text-decoration: underline; text-underline-offset: 0.15em; }
	a:hover .view { border-color: var(--wax); }
	p { margin: 0.2rem 0 0; line-height: 1.4; }
	.lead { margin: 0.8rem 0 0; }
</style>
