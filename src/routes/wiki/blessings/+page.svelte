<script lang="ts">
	import { settle } from '#lib/wiki/settle.ts';
	import Things from '#lib/wiki/Things.svelte';
	import { elements, rarities } from '#lib/wiki/words.ts';
	import type { PageProps } from './$types';
	let { data }: PageProps = $props();

	let element = $state('');
	let rarity = $state('');
	let changes = $state('');
	const kinds = ['Attack', 'Skill 1', 'Skill 2', 'Ultimate', 'Dash'];
	const shown = $derived(
		data.blessings.filter((b) => (!element || b.element === element) && (!rarity || b.rarity === rarity) && (!changes || (changes === 'other' ? !kinds.includes(b.skill) : b.skill === changes)))
	);
	const groups = $derived(elements.map((e) => ({ e, list: shown.filter((b) => b.element === e).sort((a, b) => rarities.indexOf(a.rarity) - rarities.indexOf(b.rarity)) })).filter((g) => g.list.length));
	const filtered = $derived(!!(element || rarity || changes));
	// by keyboard, the button that goes away hands the focus back
	function clear(e: MouseEvent) { element = rarity = changes = ''; if (!e.detail) document.getElementById('element')?.focus(); }
	let results = $state<HTMLElement>();
	$effect.pre(() => { void groups; settle(results); });
	const with_: Record<string, string> = { Attack: 'your attack', 'Skill 1': 'your first skill', 'Skill 2': 'your second skill', Skills: 'both skills', Ultimate: 'your ultimate', Dash: 'your dash' };
	const when: Record<string, string> = { Kills: 'Works when you bring something down', Poison: 'Works on poison', Burn: 'Works on fire', Wind: 'Works with the wind', 'Stand still': 'Works while you stand still', Death: 'Works when you would fall', Hurt: 'Works when you are hurt', Frozen: 'Works on what is frozen', 'Every 8 s': 'Works every 8 s', Move: 'Works while you move', Hits: 'Works when you hit', Crits: 'Works on critical hits' };
	const tag = (b: { rarity: string; skill: string }) => (with_[b.skill] ? `${b.rarity} / changes ${with_[b.skill]}` : `${b.rarity} / ${when[b.skill] ?? b.skill}`);
</script>

<svelte:head>
	<title>Blessings | Windroot wiki</title>
	<meta name="description" content="All {data.blessings.length} blessings in Windroot by element and rarity, what each one changes, and which pairs of elements make a combo." />
</svelte:head>

<h1>Blessings</h1>
<p class="lead">After each fight you pick one of three. They change what a skill does, not only how hard it hits, and they last until the run ends.</p>

<h2 id="combos">Pairs that work together</h2>
<ul class="combos">
	{#each data.combos as c (c)}<li><b>{c.slice(0, c.indexOf(':'))}</b>{c.slice(c.indexOf(':'))}</li>{/each}
</ul>

<div class="filters">
	<div>
		<label for="element">Element</label>
		<select id="element" bind:value={element}><option value="">All six</option>{#each elements as e (e)}<option>{e}</option>{/each}</select>
	</div>
	<div>
		<label for="rarity">Rarity</label>
		<select id="rarity" bind:value={rarity}><option value="">Any</option>{#each rarities as r (r)}<option>{r}</option>{/each}</select>
	</div>
	<div>
		<label for="changes">What it changes</label>
		<select id="changes" bind:value={changes}>
			<option value="">Anything</option><option value="Attack">Attack</option><option value="Skill 1">First skill</option><option value="Skill 2">Second skill</option><option value="Ultimate">Ultimate</option><option value="Dash">Dash</option><option value="other">Something else</option>
		</select>
	</div>
</div>
<div class="tally">
	<p class="count" aria-live="polite">{filtered ? `${shown.length} of ${data.blessings.length}` : `${data.blessings.length} in all, seven for each element`}</p>
	<button type="button" class={['plank small', { away: !filtered }]} onclick={clear}>Show all again</button>
</div>

<div class="results" bind:this={results}>
{#each groups as g (g.e)}
	<section class={g.e.toLowerCase()}>
		<h2><span class="mark" aria-hidden="true"></span>{g.e}</h2>
		<Things list={g.list.map((b) => ({ slug: b.slug, name: b.name, pic: `/art/blessings/${b.slug}.webp`, tag: tag(b), text: b.text + '.' }))} />
	</section>
{/each}
{#if !shown.length}<p data-part>No blessing is all of that at once. Change one of the three choices.</p>{/if}
</div>

<style>
	.combos { margin: 0; padding: 0; list-style: none; max-width: 46rem; }
	.combos li { padding: 0.45rem 0; border-top: 2px solid var(--rule); }
	.combos li:last-child { border-bottom: 2px solid var(--rule); }
	.filters { margin-top: 2.4rem; }
	.mark { display: inline-block; width: 18px; height: 18px; margin-right: 0.6rem; background: var(--e); box-shadow: 0 0 0 3px var(--bark); vertical-align: -1px; }
	.wind { --e: #86e6da; } .root { --e: #7da33f; } .ember { --e: #ee7a35; } .frost { --e: #a9d6ff; } .spore { --e: #b66ad0; } .storm { --e: #f3d455; }
</style>
