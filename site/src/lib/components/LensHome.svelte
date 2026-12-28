<script lang="ts">
	import PostList from '#lib/components/PostList.svelte';
	import type { Post } from '#lib/posts.ts';
	import type { LensPage } from '#lib/themes.ts';

	let { copy, posts }: { copy: LensPage; posts: Post[] } = $props();
</script>

<section class="landing-hero" aria-labelledby="lens-headline">
	<div class="landing-hero-inner">
		<h1 id="lens-headline">{copy.headline}</h1>
		<p class="lede">{copy.lede}</p>
	</div>
</section>

<section class="section-inner" aria-labelledby="lens-section">
	<h2 id="lens-section">{copy.section}</h2>
	{#if posts.length === 0}
		<p class="empty">{copy.empty}</p>
	{:else}
		<PostList {posts} />
	{/if}
</section>
