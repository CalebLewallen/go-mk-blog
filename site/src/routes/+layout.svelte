<script lang="ts">
	import { onNavigate } from '$app/navigation';
	import { page } from '$app/state';
	import favicon from '#lib/assets/favicon.svg';
	import SiteHeader from '#lib/components/SiteHeader.svelte';
	import type { Lens } from '#lib/themes.ts';
	import type { LayoutProps } from './$types';
	import '../app.css';

	let { children }: LayoutProps = $props();

	const lens = $derived((page.data.lens as Lens | undefined) ?? 'all');

	onNavigate((navigation) => {
		if (!document.startViewTransition) return;
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

		return new Promise((resolve) => {
			document.startViewTransition(async () => {
				resolve();
				await navigation.complete;
			});
		});
	});
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<title>
		{page.data.title === 'Caleb Lewallen' || !page.data.title
			? 'Caleb Lewallen'
			: `${page.data.title} — Caleb Lewallen`}
	</title>
	{#if page.data.summary}
		<meta name="description" content={page.data.summary} />
	{/if}
	{#if page.data.robots === false}
		<meta name="robots" content="noindex" />
	{/if}
</svelte:head>

<div class="shell" data-theme={lens}>
	<SiteHeader {lens} />
	<main>
		{@render children()}
	</main>
	<footer class="site-footer">
		<div class="site-footer-inner">
			<span>Caleb Lewallen</span>
			<a href="https://www.linkedin.com/in/caleb-lewallen-b8699365/">LinkedIn</a>
		</div>
	</footer>
</div>
