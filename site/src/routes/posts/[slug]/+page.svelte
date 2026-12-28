<script lang="ts">
	import { page } from '$app/state';
	import { formatDate, getPost } from '#lib/posts.ts';
	import { lensPages, type Lens } from '#lib/themes.ts';

	const post = $derived(getPost(page.params.slug ?? ''));
	const lens = $derived((page.data.lens as Lens | undefined) ?? 'all');
</script>

{#if post}
	{@const Content = post.component}
	<article class="article">
		<p class="article-kicker">
			<a href={lensPages[lens].href}>{lensPages[lens].label}</a>
			{#if formatDate(post.date)}
				· {formatDate(post.date)}
			{/if}
		</p>
		<h1>{post.title}</h1>
		<div class="prose">
			<Content />
		</div>
	</article>
{/if}
