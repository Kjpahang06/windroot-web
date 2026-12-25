<script lang="ts">
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import type { Found } from './index-of.ts';

	let query = $state('');
	let found = $state<Found[]>([]);
	let at = $state(-1);
	let open = $state(false);
	let field: HTMLInputElement;
	let box: HTMLElement;
	let look: ((q: string) => Found[]) | undefined;

	async function ready() {
		look ??= (await import('./index-of.ts')).search;
	}
	async function changed() {
		await ready();
		found = look!(query);
		at = found.length ? 0 : -1;
		open = query.trim().length > 0;
	}
	const link = (f: Found) => resolve(f.href as '/');

	async function visit(f: Found) {
		open = false;
		query = '';
		field.blur();
		await goto(link(f));
	}
	function keys(e: KeyboardEvent) {
		if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
			if (!found.length) return;
			e.preventDefault();
			open = true;
			at = (at + (e.key === 'ArrowDown' ? 1 : -1) + found.length) % found.length;
			document.getElementById('found-' + at)?.scrollIntoView({ block: 'nearest' });
		} else if (e.key === 'Enter' && open && found[at]) {
			e.preventDefault();
			visit(found[at]);
		} else if (e.key === 'Escape') {
			if (open) open = false;
			else query = '';
		}
	}
	function anywhere(e: KeyboardEvent) {
		const t = e.target as HTMLElement;
		if (e.key === '/' && !e.ctrlKey && !e.metaKey && !/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)) {
			e.preventDefault();
			field.focus();
		}
	}
</script>

<svelte:window onkeydown={anywhere} onpointerdown={(e) => { if (open && !box.contains(e.target as Node)) open = false; }} />

<div class="search" bind:this={box}>
	<label for="look">Look something up</label>
	<input
		id="look" type="search" autocomplete="off" spellcheck="false" placeholder="Try boar, or frost" enterkeyhint="go"
		role="combobox" aria-expanded={open} aria-controls="found" aria-autocomplete="list" aria-activedescendant={open && at >= 0 ? 'found-' + at : undefined}
		bind:this={field} bind:value={query} onfocus={ready} oninput={changed} onkeydown={keys}
	/>
	<div class="list" id="found" role="listbox" aria-label="What was found" hidden={!open}>
		{#each found as f, i (f.href)}
			<!-- svelte-ignore a11y_click_events_have_key_events -->
			<div class="row" id="found-{i}" role="option" tabindex="-1" aria-selected={i === at} onpointermove={() => (at = i)} onclick={() => visit(f)}>
				<span class="pic pixel" style:aspect-ratio="{f.w}/{f.h}">
					{#if f.pic}<img src={f.pic} alt="" style="width:{f.sheet * 100}%" />{/if}
				</span>
				<span class="name">{f.name}</span>
				<span class="kind">{f.kind}</span>
				<span class="about">{f.about}</span>
			</div>
		{/each}
		{#if open && !found.length}<p class="none">Nothing in the Codex by that name. Try one word, such as frost, dash or boar.</p>{/if}
	</div>
	<p class="sr" aria-live="polite">{open ? (found.length ? `${found.length} found` : 'Nothing found') : ''}</p>
</div>

<style>
	.search { position: relative; }
	label { display: block; font: 700 1.05rem / 1.2 var(--head); margin-bottom: 0.35rem; }
	input {
		width: 100%; height: 3rem; padding: 0 0.9rem; font: 400 1.15rem var(--body); color: var(--ink); background: #f6eed5; border: 2px solid var(--bark); border-radius: 0; appearance: none;
	}
	input::placeholder { color: #6b5441; opacity: 1; }
	input::-webkit-search-cancel-button { appearance: none; }
	.list { position: absolute; z-index: 20; top: calc(100% + 4px); left: 0; right: 0; max-height: min(30rem, 62vh); overflow-y: auto; background: #f6eed5; color: var(--ink); border: 2px solid var(--bark); box-shadow: 0 10px 0 -4px #0004; }
	.list:not([hidden]) { animation: drop 180ms cubic-bezier(0.2, 0.7, 0.2, 1); }
	@keyframes drop { from { opacity: 0; translate: 0 -8px; } }
	@media (prefers-reduced-motion: reduce) { .list:not([hidden]) { animation: none; } }
	.row { display: grid; grid-template-columns: 42px 1fr auto; column-gap: 0.8rem; align-items: center; padding: 0.45rem 0.7rem; min-height: 56px; cursor: pointer; }
	.row[aria-selected='true'] { background: var(--gold); }
	.pic { grid-row: span 2; max-width: 42px; max-height: 42px; width: 100%; overflow: hidden; margin: auto; display: block; }
	.pic img { max-width: none; height: auto; }
	.name { font-weight: 700; line-height: 1.2; }
	.kind { font-size: 0.95rem; }
	.about { grid-column: 2 / 4; font-size: 1rem; line-height: 1.25; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
	.none { padding: 0.9rem; margin: 0; }
	@media (min-width: 64rem) { .list { right: auto; width: 34rem; } }
</style>
