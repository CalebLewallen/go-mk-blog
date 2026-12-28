import { publishedPosts } from '#lib/posts.ts';

export const prerender = true;

const site = 'https://caleblewallen.com';

export function GET() {
	const urls = ['/', '/product', '/making', '/theology', ...publishedPosts.filter((post) => post.robots).map((post) => `/posts/${post.slug}`)];
	const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((url) => `  <url><loc>${site}${url}</loc></url>`).join('\n')}
</urlset>
`;

	return new Response(body, {
		headers: {
			'Content-Type': 'application/xml'
		}
	});
}
