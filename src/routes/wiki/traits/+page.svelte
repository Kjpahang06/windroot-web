<script lang="ts">
	import Things from '#lib/wiki/Things.svelte';
	import type { PageProps } from './$types';
	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>Traits | Windroot wiki</title>
	<meta name="description" content="All {data.traits.length} traits in Windroot. You pick one at the start of a run: every trait is a gift and a price." />
</svelte:head>

<h1>Traits</h1>
<p class="lead">You pick one at the start of a run and keep it to the end. Every trait is a gift with a price, and the price is in red.</p>

<div class="list"><Things tag="h2" list={data.traits.map((t) => ({ slug: t.slug, name: t.name, pic: `/art/traits/${t.slug}.webp`, tag: '', text: t.benefit + '.', cost: t.cost + '.' }))} /></div>

<style>
	.list { margin-top: 2rem; }
</style>
