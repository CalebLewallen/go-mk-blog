import type { Component } from 'svelte';
import { isTopic, type Lens, type Topic } from './themes';

export type Post = {
	slug: string;
	title: string;
	published: boolean;
	date: string;
	author: string;
	topics: Topic[];
	robots: boolean;
	summary: string;
	hero?: string;
	component: Component;
};

type MarkdownModule = {
	metadata: Record<string, unknown>;
	default: Component;
};

const modules = import.meta.glob<MarkdownModule>('../content/posts/*.md', { eager: true });

function asString(value: unknown): string {
	return typeof value === 'string' ? value : '';
}

function asTopics(value: unknown): Topic[] {
	if (!Array.isArray(value)) return [];
	return value.filter((item): item is Topic => typeof item === 'string' && isTopic(item));
}

function slugFromPath(path: string): string {
	const file = path.split('/').pop() ?? path;
	return file.replace(/\.md$/, '');
}

function time(date: string): number {
	const parsed = Date.parse(date);
	return Number.isNaN(parsed) ? 0 : parsed;
}

export const posts: Post[] = Object.entries(modules)
	.map(([path, mod]) => {
		const meta = mod.metadata ?? {};
		const hero = asString(meta.hero);
		return {
			slug: slugFromPath(path),
			title: asString(meta.title) || slugFromPath(path),
			published: meta.published === true,
			date: asString(meta.date),
			author: asString(meta.author) || 'Caleb Lewallen',
			topics: asTopics(meta.topics),
			robots: meta.robots !== false,
			summary: asString(meta.summary),
			hero: hero || undefined,
			component: mod.default
		};
	})
	.sort((a, b) => time(b.date) - time(a.date) || a.title.localeCompare(b.title));

export const publishedPosts = posts.filter((post) => post.published);

export function postsFor(lens: Lens): Post[] {
	if (lens === 'all') return publishedPosts;
	return publishedPosts.filter((post) => post.topics.includes(lens));
}

export function getPost(slug: string): Post | undefined {
	return posts.find((post) => post.slug === slug);
}

export function formatDate(date: string): string {
	const parsed = Date.parse(date);
	if (!date || Number.isNaN(parsed)) return '';
	return new Intl.DateTimeFormat('en-US', {
		month: 'short',
		day: 'numeric',
		year: 'numeric',
		timeZone: 'UTC'
	}).format(new Date(parsed));
}
