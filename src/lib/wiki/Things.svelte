<script lang="ts" module>
	export type Thing = { slug: string; name: string; pic: string; tag: string; text: string; cost?: string };
</script>

<script lang="ts">
	// Blessings, relics and traits: a painting, a name, and what it does.
	let { list, tag = 'h3' }: { list: Thing[]; tag?: 'h2' | 'h3' } = $props();
</script>

<ul>
	{#each list as t (t.slug)}
		<li id={t.slug}>
			<img class="pixel" src={t.pic} alt="" width="84" height="84" loading="lazy" decoding="async" />
			<div>
				<svelte:element this={tag} class="name">{t.name}</svelte:element>
				{#if t.tag}<p class="tag">{t.tag}</p>{/if}
				<p>{t.text}</p>
				{#if t.cost}<p class="cost">{t.cost}</p>{/if}
			</div>
		</li>
	{/each}
</ul>

<style>
	ul { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 21rem), 1fr)); gap: 1.5rem 2.4rem; }
	li { display: grid; grid-template-columns: 84px minmax(0, 1fr); gap: 1.1rem; align-items: start; }
	p { margin: 0.15rem 0 0; line-height: 1.4; }
	ul .name { font-size: 1.35rem !important; margin: 0 !important; }
	.tag { color: var(--ink-soft); font-style: italic; }
	.cost { color: var(--wax); }
</style>
