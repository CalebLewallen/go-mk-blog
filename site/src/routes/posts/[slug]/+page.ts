import { error } from '@sveltejs/kit';
import { getPost, publishedPosts } from '#lib/posts.ts';
import type { Topic } from '#lib/themes.ts';

export function entries() {
	return publishedPosts.map((post) => ({ slug: post.slug }));
}

export function load({ params }: { params: { slug: string } }) {
	const post = getPost(params.slug);
	if (!post || !post.published) error(404, 'Not found');

	const topic: Topic | undefined = post.topics[0];
	return {
		lens: topic ?? 'all',
		title: post.title,
		summary: post.summary,
		robots: post.robots
	};
}
