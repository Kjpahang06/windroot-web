<script lang="ts">
	import { afterNavigate } from '$app/navigation';
	import { resolve } from '$app/paths';
	import Creatures from '#lib/wiki/Creatures.svelte';
	import { settle } from '#lib/wiki/settle.ts';
	import Secret from '#lib/wiki/Secret.svelte';
	import { tint } from '#lib/wiki/words.ts';
	import type { PageProps } from './$types';
	let { data }: PageProps = $props();

	let word = $state('');
	let land = $state('');
	let hits = $state('');
	let secret = $state(false);
	const all = $derived(data.lands.filter((l) => !l.secret).reduce((n, l) => n + l.creatures.length, 0));
	const shown = $derived(
		data.lands
			.map((l) => ({
				...l,
				creatures: l.creatures.filter((c) => (!land || l.id === land) && (!hits || (hits === 'elite' ? c.elite : c.element === hits)) && (c.name + ' ' + c.text).toLowerCase().includes(word.trim().toLowerCase()))
			}))
			.filter((l) => l.creatures.length)
	);
	const open = $derived(shown.filter((l) => !l.secret));
	const hidden = $derived(shown.filter((l) => l.secret));
	const count = $derived(open.reduce((n, l) => n + l.creatures.length, 0));
	const filtered = $derived(!!(word.trim() || land || hits));
	let results = $state<HTMLElement>();
	$effect.pre(() => { void shown; settle(results); });

	// a link to one that hides in the secret land opens it
	afterNavigate(({ to }) => {
		const id = to?.url.hash.slice(1);
		if (!id) return;
		if (data.lands.some((l) => l.secret && l.creatures.some((c) => c.slug === id))) secret = true;
		setTimeout(() => document.getElementById(id)?.scrollIntoView({ block: 'center' }), 60);
	});
	// by keyboard, the button that goes away hands the focus back
	function clear(e: MouseEvent) { word = land = hits = ''; if (!e.detail) document.getElementById('word')?.focus(); }
</script>

<svelte:head>
	<title>Creatures | Windroot wiki</title>
	<meta name="description" content="Every creature in Windroot, land by land: how it attacks, how much health it has, and how to deal with it." />
</svelte:head>

{#snippet group(l: (typeof shown)[number])}
	<section style={tint(l.colors)}>
		<h2><a href={resolve('/wiki/lands/[id]', { id: l.id })}>{l.name}</a></h2>
		<Creatures list={l.creatures} land={l.id} />
	</section>
{/snippet}

<h1>Creatures</h1>
<p class="lead">Every land has four kinds and an elite. Where they share a shape they share a trick: a boar charges in a straight line wherever it lives.</p>

<div class="filters">
	<div><label for="word">Name or word</label><input class="field" id="word" type="search" bind:value={word} autocomplete="off" /></div>
	<div>
		<label for="land">Land</label>
		<select id="land" bind:value={land}>
			<option value="">All of them</option>
			{#each data.lands.filter((l) => !l.secret) as l (l.id)}<option value={l.id}>{l.name}</option>{/each}
		</select>
	</div>
	<div>
		<label for="hits">Show</label>
		<select id="hits" bind:value={hits}>
			<option value="">Every kind</option>
			<option value="elite">Elites</option>
			<option value="Fire">Those that burn</option>
			<option value="Frost">Those that chill</option>
			<option value="Poison">Those that poison</option>
			<option value="Wind">Those that shove</option>
		</select>
	</div>
</div>
<div class="tally">
	<p class="count" aria-live="polite">{filtered ? `${count} of ${all}` : `${all}, and five more in a secret place`}</p>
	<button type="button" class={['plank small', { away: !filtered }]} onclick={clear}>Show all again</button>
</div>

<div class="results" bind:this={results}>
{#each open as l (l.id)}{@render group(l)}{/each}
{#if !count}<p data-part>None here match. Try another word, or show all again.</p>{/if}
{#if hidden.length && !land}<Secret bind:open={secret}>{#each hidden as l (l.id)}{@render group(l)}{/each}</Secret>{/if}
</div>

<style>
	h2 a { text-decoration: none; }
	h2 a:hover { text-decoration: underline; text-underline-offset: 0.15em; }
	.field { width: 13rem; }
	@media (max-width: 34rem) { .filters > div, .field, select { width: 100%; } }
</style>
