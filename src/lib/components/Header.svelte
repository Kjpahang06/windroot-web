<script lang="ts">
	import { page } from '$app/state';
	let { over = false }: { over?: boolean } = $props();
	const links = [['/', 'Home'], ['/play', 'Play'], ['/story', 'Story'], ['/wiki', 'Wiki'], ['/trailers', 'Trailers'], ['/download', 'Download']];
	const here = (h: string) => page.url.pathname === h || h !== '/' && page.url.pathname.startsWith(h + '/');
</script>

<header class={{ over }}>
	<a class="home" href="/" aria-label="Windroot, home">{#if !over}<img src="/art/logo-s.webp" alt="" width="828" height="226" />{/if}</a>
	<nav aria-label="Main">
		{#each links as [href, name] (href)}<a {href} aria-current={here(href) ? 'page' : undefined}>{name}</a>{/each}
	</nav>
</header>

<style>
	header { display: flex; align-items: center; justify-content: space-between; gap: 1rem 2rem; padding: 0.7rem var(--edge); background: var(--night); position: relative; z-index: 12; }
	header.over { position: absolute; inset: 0 0 auto; background: linear-gradient(#071a2bb3, transparent); padding-bottom: 2.4rem; }
	.home { display: block; min-width: 1px; }
	.home img { width: 168px; height: auto; }
	nav { display: flex; gap: 0.2rem 1.5rem; font: 700 var(--s0) / 1 var(--head); flex-wrap: wrap; }
	nav a { transition: border-color 200ms; text-decoration: none; padding: 0.85rem 0.1rem 0.75rem; color: #fff6dc; border-bottom: 3px solid transparent; text-shadow: 0 2px 0 #0b1f22aa; }
	nav a:hover { border-color: var(--gust); }
	nav a[aria-current] { border-color: var(--gold); }
	@media (max-width: 640px) {
		header { justify-content: center; flex-direction: column; gap: 0; padding: 0.6rem 0.6rem 0.3rem; }
		header.over { padding-bottom: 1.6rem; }
		nav { flex-wrap: nowrap; justify-content: space-between; width: 100%; max-width: 30rem; gap: 0 0.25rem; font-size: clamp(0.76rem, 4.1vw, 1.15rem); }
	}
</style>
