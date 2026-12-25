<script lang="ts">
	import type { PageProps } from './$types';
	let { data }: PageProps = $props();

	const says = (name: string) => data.guide.find((g) => g.name === name)!;
	const parts = (name: string) => says(name).text.split('\n\n');
	const pairs = (name: string) => parts(name).filter((p) => /^[A-Z][^.]*: /.test(p)).map((p) => [p.slice(0, p.indexOf(':')), p.slice(p.indexOf(':') + 2)]);
	const id = (name: string) => name.toLowerCase().replace(/[^a-z]+/g, '-');
	const upper = (s: string) => s[0].toUpperCase() + s.slice(1);

	const controls = [
		['Move', 'W A S D', 'Left stick', 'The left thumb stick'],
		['Aim', 'Mouse', 'Right stick', 'Drag a skill button'],
		['Attack', 'Left click', 'X', 'The Attack button'],
		['First skill', 'Right click or Q', 'Y', 'The first skill button'],
		['Second skill', 'E', 'B', 'The second skill button'],
		['Ultimate / once charged', 'R', 'Right trigger', 'The button with the full ring'],
		['Dash', 'Space or Shift', 'A', 'The Dash button'],
		['Gale / once the meter is full', 'G or Tab', 'Left bumper', 'The Gale button'],
		['Use a gate, a chest or a shop', 'F', 'D-pad up', 'The Use button'],
		['Turn the camera', 'T', 'Press the right stick', 'The View button'],
		['Zoom', 'Mouse wheel', 'D-pad left and right', 'The two zoom buttons'],
		['Pause', 'Esc', 'Start', 'The II button']
	];
	const rest = ['Growing stronger', 'Elites', 'The seed', 'Story mode', 'The Training Grove'];
</script>

<svelte:head>
	<title>Windroot wiki: how to play, heroes, lands, creatures and blessings</title>
	<meta name="description" content="Everything in Windroot's Codex: how the wind works, the controls, {data.counts.heroes} heroes, {data.counts.lands} lands, {data.counts.creatures} creatures and every blessing, relic and trait." />
</svelte:head>

<h1>Start here</h1>
<div class="goal" id={id('The goal')}>
	<div>
		{#each parts('The goal') as p, i (i)}<p class={{ lead: i === 0 }}>{p}</p>{/each}
	</div>
	<img class="pixel" src="/art/bits/MenuNewRun.webp" alt="" width="168" height="168" />
</div>

<h2 id="fighting">Controls</h2>
<div class="table" role="table" aria-label="Controls">
	<div class="tr head" role="row"><span role="columnheader">To do this</span><span role="columnheader">Keyboard and mouse</span><span role="columnheader">Gamepad</span><span role="columnheader">Touch</span></div>
	{#each controls as [what, keys, pad, touch] (what)}
		<div class="tr" role="row">
			<span class="what" role="rowheader">{what}</span>
			<span role="cell" data-on="Keys">{keys}</span><span role="cell" data-on="Pad">{pad}</span><span role="cell" data-on="Touch">{touch}</span>
		</div>
	{/each}
</div>
<p class="soft after">{parts('Fighting').at(-1)} The keys can be changed in Options.</p>

{#snippet part(name: string, pic: string)}
	<section class="part" id={id(name)}>
		<img class="pixel" src="/art/bits/{pic}.webp" alt="" width="84" height="84" loading="lazy" />
		<div>
			<h2>{name}</h2>
			<p class="tag">{says(name).tag}</p>
			{#each parts(name).filter((p) => !/^[A-Z][^.]*: /.test(p)) as p, i (i)}<p>{p}</p>{/each}
		</div>
	</section>
{/snippet}

{@render part('The wind', 'TailwindBorn')}
{@render part('Gale', 'PowerGale')}
{@render part('The road', 'WayfinderMap')}

<section class="part" id="combos">
	<img class="pixel" src="/art/bits/GuideCombos.webp" alt="" width="84" height="84" loading="lazy" />
	<div>
		<h2>Combos</h2>
		<p class="tag">{says('Combos').tag}</p>
		<dl>
			{#each pairs('Combos') as [a, b] (a)}<div><dt>{a}</dt><dd>{upper(b)}</dd></div>{/each}
		</dl>
	</div>
</section>

<section class="part" id="power-ups">
	<img class="pixel" src="/art/bits/PowerMight.webp" alt="" width="84" height="84" loading="lazy" />
	<div>
		<h2>Power-ups</h2>
		<p class="tag">{says('Power-ups').tag}</p>
		<dl>
			{#each pairs('Power-ups') as [a, b] (a)}<div><dt>{a}</dt><dd>{upper(b)}</dd></div>{/each}
		</dl>
		<p>{parts('Power-ups').at(-1)}</p>
	</div>
</section>

{#each rest as name (name)}
	{@render part(name, { 'Growing stronger': 'MenuTree', Elites: 'GateElite', 'The seed': 'WanderingSeed', 'Story mode': 'MenuCodex', 'The Training Grove': 'MenuGrove' }[name]!)}
{/each}

<style>
	.goal { display: flex; gap: 1.5rem 3rem; align-items: center; }
	.goal img { flex: none; }
	.table { border-bottom: 2px solid var(--rule); max-width: 58rem; }
	.tr { display: grid; grid-template-columns: 1.35fr 1fr 1fr 1.2fr; gap: 0 1.2rem; padding: 0.5rem 0; border-top: 2px solid var(--rule); line-height: 1.35; }
	.head { border-top: 0; font-weight: 700; }
	.what { font-weight: 700; }
	.after { margin-top: 1rem; }
	.part { display: grid; grid-template-columns: 84px minmax(0, 1fr); gap: 0 1.6rem; margin-top: 2.6rem; }
	.part h2 { margin: 0; }
	.tag { color: var(--ink-soft); font-style: italic; margin-bottom: 0.7rem; }
	dl { margin: 0 0 1em; }
	dl div { display: grid; grid-template-columns: 13rem minmax(0, 1fr); gap: 0 1.2rem; padding: 0.4rem 0; border-top: 2px solid var(--rule); }
	dl div:last-child { border-bottom: 2px solid var(--rule); }
	dt { font-weight: 700; }
	dd { margin: 0; }
	@media (max-width: 46rem) {
		.goal { display: block; }
		.goal img { display: none; }
		.head { display: none; }
		.tr { grid-template-columns: 4rem minmax(0, 1fr); row-gap: 0.1rem; }
		.what { grid-column: 1 / 3; }
		.tr [data-on] { grid-column: 1 / 3; display: grid; grid-template-columns: subgrid; }
		.tr [data-on='Touch'] { order: 1; }
		.tr [data-on='Keys'], .tr [data-on='Pad'] { order: 2; }
		.tr [data-on]::before { content: attr(data-on); color: var(--ink-soft); }
		.part { grid-template-columns: minmax(0, 1fr); }
		dl div { grid-template-columns: minmax(0, 1fr); }
	}
</style>
