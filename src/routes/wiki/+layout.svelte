<script lang="ts">
	import { onMount, type Snippet } from 'svelte';
	import { afterNavigate } from '$app/navigation';
	import { page } from '$app/state';
	import { resolve } from '$app/paths';
	import Search from '#lib/wiki/Search.svelte';
	import { chapters } from '#lib/wiki/words.ts';
	import { site } from '#lib/site.ts';
	import '#lib/wiki/wiki.css';

	let { children }: { children: Snippet } = $props();
	const here = $derived((page.route.id ?? '').split('/')[2] ?? '');
	let still = $state(false);

	onMount(() => {
		try { still = localStorage.getItem('wiki-still') === '1'; } catch { /* private window */ }
	});
	// Lights up what a link or the search led to.
	afterNavigate(({ to }) => {
		document.querySelectorAll('[data-found]').forEach((e) => e.removeAttribute('data-found'));
		const id = to?.url.hash.slice(1);
		if (id) document.getElementById(id)?.setAttribute('data-found', '');
	});
	function hold() {
		still = !still;
		try { localStorage.setItem('wiki-still', still ? '1' : '0'); } catch { /* private window */ }
	}
</script>

<svelte:head>
	<link rel="canonical" href={site.url + page.url.pathname} />
	<meta property="og:type" content="article" />
	<meta property="og:url" content={site.url + page.url.pathname} />
	<meta property="og:image" content="{site.url}/art/share.jpg" />
	<meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<div class={["wiki", { still }]}>
	<div class="book">
		<div class="cloth">
			<Search />
			<nav aria-label="Chapters of the wiki">
				<ul>
					{#each chapters as c (c.path)}
						<li><a href={resolve((c.path ? `wiki/${c.path}` : 'wiki') as '/')} aria-current={here === c.path ? (page.params.id ? 'true' : 'page') : undefined}>{c.name}</a></li>
					{/each}
				</ul>
			</nav>
		</div>
		<div class="page">{@render children()}</div>
		<div class="foot">
			<button class="plank quiet small" type="button" onclick={hold}><span class={{ off: still }}>Hold the pictures still</span><span class={{ off: !still }}>Let the pictures move</span></button>
			<p>Taken from version 0.10.0 of the game. Numbers can change with a new version.</p>
		</div>
	</div>
</div>

<style>
	.cloth { position: relative; z-index: 5; padding: 0 1rem 1rem; color: var(--parch); }
	ul { list-style: none; margin: 1rem 0 0; padding: 0; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 4px; }
	nav a { display: grid; place-items: center; text-align: center; min-height: 44px; padding: 0.2rem; font: 700 1.05rem / 1 var(--head); text-decoration: none; background: var(--pine); color: var(--parch); transition: background-color 180ms, color 180ms, margin 220ms cubic-bezier(0.2, 0.7, 0.2, 1); }
	nav a:hover { background: #24665f; }
	nav a[aria-current] { background: var(--parch); color: #33211a; }
	.foot { display: flex; flex-wrap: wrap; align-items: center; gap: 0.4rem 1.6rem; padding: 1rem 1rem 0; color: #b9c4b0; font-size: 1.05rem; }
	.foot p { margin: 0; }
	.foot button { display: grid; }
	.foot button span { grid-area: 1 / 1; }
	.off { visibility: hidden; }
	@media (max-width: 26rem) { nav a { font-size: 0.92rem; padding: 0.2rem 0; } }
	@media (min-width: 64rem) {
		.book { display: grid; grid-template-columns: 13.5rem minmax(0, 1fr); align-items: start; }
		.cloth { position: sticky; top: calc(var(--bar) + 0.6rem); padding: 1.5rem 1.4rem 0 0; margin-right: -1px; }
		ul { display: block; margin-top: 1.6rem; }
		li + li { margin-top: 5px; }
		nav a { justify-items: start; text-align: left; padding: 0 1.1rem; margin-right: 0; font-size: 1.25rem; clip-path: polygon(10px 0, 100% 0, 100% 100%, 10px 100%, 0 50%); padding-left: 1.6rem; }
		nav a[aria-current] { margin-right: -1.4rem; }
		.foot { grid-column: 2; }
	}
	@media (prefers-reduced-motion: reduce) { nav a { transition: none; } }
</style>
