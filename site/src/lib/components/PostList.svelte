<script lang="ts">
	import { formatDate, type Post } from '#lib/posts.ts';

	let { posts }: { posts: Post[] } = $props();
</script>

<ol class="post-list">
	{#each posts as post (post.slug)}
		<li>
			<a href="/posts/{post.slug}">
				<h3>{post.title}</h3>
				<p class="post-meta">
					{post.author}{#if formatDate(post.date)} · {formatDate(post.date)}{/if}
				</p>
				{#if post.summary}
					<p class="post-summary">{post.summary}</p>
				{/if}
			</a>
		</li>
	{/each}
</ol>
