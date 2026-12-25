<script lang="ts">
	import { resolve } from '$app/paths';
	import Portrait from '#lib/wiki/Portrait.svelte';
	import type { PageProps } from './$types';
	let { data }: PageProps = $props();
	const h = $derived(data.hero);
	const moves = $derived([
		{ name: 'Strike', when: 'Attack', text: h.moves[0], evo: undefined },
		{ name: h.skills[0], when: `First skill / comes back in ${h.wait[0]}\u00a0s`, text: h.moves[1], evo: h.evo[0] },
		{ name: h.skills[1], when: `Second skill / comes back in ${h.wait[1]}\u00a0s`, text: h.moves[2], evo: h.evo[1] },
		{ name: h.skills[2], when: 'Ultimate / once charged', text: h.moves[3], evo: h.evo[2] }
	]);
	const wear = ['', '-a', '-b'];
</script>

<svelte:head>
	<title>{h.name}, {h.role} | Windroot wiki</title>
	<meta name="description" content="{h.name} in Windroot. {h.summary} Skills: {h.skills.join(', ')}." />
</svelte:head>

<div class="hero">
	<div class="frame pixel">
		<img class="behind" src="/art/lands/tree.webp" alt="" width="480" height="270" draggable="false" />
		{#key h.id}<Portrait id={h.id} alt="{h.name}, close up" />{/key}
	</div>

	<header>
		<h1>{h.name}</h1>
		<p class="role">{h.role} / {h.cost ? `woken with ${h.cost} Rootlight at the World Tree` : 'awake from the start'}</p>
		<p class="lead">{h.how}</p>
		<p class="soft">{h.person}.</p>
	</header>

	<section class="moves">
		<h2>Moves</h2>
		<ol>
			{#each moves as m, i (m.name)}
				<li>
					<img class="pixel" src="/art/skills/{h.id}-{i}.webp" alt="" width="84" height="84" />
					<div>
						<h3>{m.name}</h3>
						<p class="when">{m.when}</p>
						<p>{m.text}</p>
						{#if m.evo}<p class="evo"><b>Can evolve into {m.evo[0]}.</b> {m.evo[1]}.</p>{/if}
					</div>
				</li>
			{/each}
		</ol>
		<p class="soft">After the second and the third elder of a run, one of your skills evolves.</p>
	</section>

	<section class="tip">
		<h2>A tip</h2>
		<p>{h.tip}</p>
	</section>

	<section class="memory">
		<h2>What they remember</h2>
		<p class="quote">{h.memory}</p>
		<p class="soft">There is more. It comes back in the Codex, a part at a time, the more often you set out as the {h.name}.</p>
	</section>
</div>

<h2>Three outfits</h2>
<ul class="outfits">
	{#each data.outfits as [name, about], i (name)}
		<li>
			<span class="pic pixel">
				<img class="behind" src="/art/lands/tree.webp" alt="" width="480" height="270" loading="lazy" draggable="false" />
				<img class="who" src="/art/heroes/{h.id}{wear[i]}.webp" alt="{h.name} in {name}" width={(i ? 112 : 896) * 2} height={(i ? 104 : 208) * 2} loading="lazy" draggable="false" />
			</span>
			<b>{name}</b>
			<p>{about}</p>
		</li>
	{/each}
</ul>

<nav class="turn" aria-label="Other heroes">
	<a href={resolve('/wiki/heroes/[id]', { id: data.before.id })}><span class="sr">Previous hero: </span>{data.before.name}</a>
	<a href={resolve('/wiki/heroes/[id]', { id: data.after.id })}><span class="sr">Next hero: </span>{data.after.name}</a>
</nav>

<style>
	.hero { display: grid; gap: 0 3.4rem; }
	.frame { position: relative; width: 336px; max-width: 100%; height: 312px; overflow: hidden; border-bottom: 6px solid var(--moss); background: var(--pine); }
	.frame :global(.portrait) { position: absolute; left: 50%; bottom: 0; margin-left: -168px; }
	.behind { position: absolute; max-width: none; left: 50%; top: -60px; width: 960px; height: 540px; margin-left: -690px; filter: brightness(0.72) saturate(0.8); }
	.pic .behind { top: -40px; }
	.role { margin: 0.3rem 0 0; font-style: italic; color: var(--ink-soft); }
	ol { list-style: none; margin: 0 0 1rem; padding: 0; }
	ol li { display: grid; grid-template-columns: 84px minmax(0, 1fr); gap: 0 1.4rem; padding: 1.1rem 0; border-top: 2px solid var(--rule); }
	ol li:last-child { border-bottom: 2px solid var(--rule); }
	ol p { margin: 0.25rem 0 0; line-height: 1.45; }
	.when { color: var(--ink-soft); }
	.evo { padding-left: 0.9rem; border-left: 6px solid var(--moss); margin-top: 0.6rem; }
	.memory .soft { margin-top: 0.7rem; }
	.outfits { list-style: none; padding: 0; margin: 0; display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 224px), 1fr)); gap: 1.4rem 1.8rem; }
	.outfits p { margin: 0; line-height: 1.4; }
	.pic { position: relative; display: block; width: 100%; max-width: 336px; height: 208px; overflow: hidden; margin-bottom: 0.6rem; background: var(--pine); }
	.who { position: absolute; left: 50%; top: 0; margin-left: -112px; max-width: none; clip-path: none; }
	.outfits li:first-child .who { clip-path: inset(0 1568px 208px 0); }
	@media (max-width: 26rem) { .frame { width: 100%; } }
	@media (max-width: 43.99rem) { .frame { margin-bottom: 1.2rem; } }
	@media (min-width: 44rem) {
		.hero { grid-template: 'frame head' auto 'moves moves' auto 'tip memory' auto / 336px minmax(0, 1fr); }
		.frame { grid-area: frame; } header { grid-area: head; align-self: center; } .moves { grid-area: moves; } .tip { grid-area: tip; } .memory { grid-area: memory; }
	}
	@media (min-width: 74rem) { .hero { grid-template: 'frame head' auto 'tip moves' auto 'memory moves' 1fr / 336px minmax(0, 1fr); } }
</style>
