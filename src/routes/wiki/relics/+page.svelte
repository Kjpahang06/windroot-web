<script lang="ts">
	import Things from '#lib/wiki/Things.svelte';
	import { rarities } from '#lib/wiki/words.ts';
	import type { PageProps } from './$types';
	let { data }: PageProps = $props();
	const groups = $derived(rarities.map((r) => ({ r, list: data.relics.filter((x) => x.rarity === r) })).filter((g) => g.list.length));
</script>

<svelte:head>
	<title>Relics | Windroot wiki</title>
	<meta name="description" content="All {data.relics.length} relics in Windroot and what they do for the rest of a run." />
</svelte:head>

<h1>Relics</h1>
<p class="lead">Treasures that work by themselves until the run ends. Elites leave them, chests hold them and shops sell them.</p>

{#each groups as g (g.r)}
	<h2>{g.r}</h2>
	<Things list={g.list.map((r) => ({ slug: r.slug, name: r.name, pic: `/art/relics/${r.slug}.webp`, tag: '', text: r.text + '.' }))} />
{/each}
