<script lang="ts">
	import { site } from '#lib/site.ts';
</script>

<footer>
	<div class="roots pixel" aria-hidden="true"></div>
	<div class="in">
		<img src="/art/studio.webp" alt="Pzytrix Studio" width="160" height="160" loading="lazy" />
		<div>
			<p>Windroot is made by Klynt James&nbsp;/ Pzytrix Studio.</p>
			<p class="small">This site sets no cookies, loads nothing from anyone else and does not watch what you do.</p>
		</div>
		<nav aria-label="Footer">
			<a href="/play">Play</a><a href="/story">Story</a><a href="/wiki">Wiki</a><a href="/trailers">Trailers</a><a href="/download">Download</a>
		</nav>
	</div>
</footer>

<style>
	footer { background: #160f0c; color: #d9c7a2; position: relative; z-index: 1; }
	.in { display: grid; grid-template-columns: auto 1fr auto; align-items: center; gap: 1.5rem 2.2rem; padding: 2.6rem var(--edge) 3rem; padding-right: calc(var(--edge) + 110px); }
	img { width: 104px; height: 104px; }
	p { margin: 0 0 0.2em; }
	.small { font-size: var(--s-1); color: #a99673; }
	nav { display: grid; grid-template-columns: auto auto; gap: 0 1.6rem; font: 700 1.05rem/1 var(--head); }
	nav a { padding: 0.75rem 0; text-decoration: none; }
	nav a:hover { color: var(--gold); }
	@media (max-width: 800px) { .in { grid-template-columns: auto 1fr; padding-right: var(--edge); padding-bottom: 6.5rem; } nav { grid-column: 1 / -1; grid-template-columns: repeat(5, auto); justify-content: start; gap: 0 1.2rem; } img { width: 78px; height: 78px; } }
	@media (max-width: 420px) { nav { display: flex; flex-wrap: wrap; gap: 0 0.95rem; } }
</style>
