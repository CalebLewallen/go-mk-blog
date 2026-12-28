import fs from 'node:fs';
import path from 'node:path';

const repoRoot = path.resolve(import.meta.dirname, '../..');
const sourceDir = path.join(repoRoot, 'posts');
const outDir = path.resolve(import.meta.dirname, '../src/content/posts');
const imageDir = path.resolve(import.meta.dirname, '../static/images');
const redirectsPath = path.resolve(import.meta.dirname, '../static/_redirects');
const nginxRedirectsPath = path.resolve(import.meta.dirname, '../deploy/legacy-redirects.conf');

function walk(dir) {
	const files = [];
	for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
		const full = path.join(dir, entry.name);
		if (entry.isDirectory()) files.push(...walk(full));
		else if (entry.name.endsWith('.md')) files.push(full);
	}
	return files;
}

function parseFrontmatter(raw) {
	const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
	if (!match) return { data: {}, body: raw };
	const data = {};
	for (const line of match[1].split(/\r?\n/)) {
		const idx = line.indexOf(':');
		if (idx === -1) continue;
		const key = line.slice(0, idx).trim();
		data[key] = line.slice(idx + 1).trim();
	}
	return { data, body: raw.slice(match[0].length) };
}

function yamlString(value) {
	return JSON.stringify(value ?? '');
}

function summaryFrom(body) {
	const paragraph = body
		.split(/\r?\n/)
		.map((line) => line.trim())
		.find(
			(line) =>
				line &&
				!line.startsWith('#') &&
				!line.startsWith('!') &&
				!line.startsWith('>') &&
				!line.startsWith('-') &&
				!line.startsWith('|') &&
				!line.startsWith('```') &&
				!line.startsWith('*')
		);
	if (!paragraph) return '';
	const text = paragraph
		.replace(/!\[[^\]]*]\([^)]*\)/g, '')
		.replace(/\[([^\]]+)]\([^)]*\)/g, '$1')
		.replace(/[*_`]/g, '')
		.replace(/\s+/g, ' ')
		.trim();
	if (text.length <= 200) return text;
	return `${text.slice(0, 197).trimEnd()}...`;
}

function escapeBraces(body) {
	const parts = body.split(/(```[\s\S]*?```|`[^`\n]+`)/g);
	return parts
		.map((part, index) => {
			if (index % 2 === 1) return part;
			return part.replace(/[{}]/g, (char) =>
				char === '{' ? '{String.fromCharCode(123)}' : '{String.fromCharCode(125)}'
			);
		})
		.join('');
}

function normalizeImages(body) {
	return body
		.replace(/!\[[^\]]*]\(\s*\)/g, '')
		.replace(/!\[\s*]\(([^)]+)\)/g, '![Illustration]($1)');
}

function addMissingImageAlt(body) {
	return body.replace(/<img\b(?![^>]*\balt=)([^>]*?)>/gi, '<img alt=""$1>');
}

function decodeHtml(value) {
	return value
		.replace(/&amp;/g, '&')
		.replace(/&#x3D;/g, '=')
		.replace(/&#39;/g, "'")
		.replace(/&quot;/g, '"');
}

function imageBasename(url) {
	const clean = decodeHtml(url).split('?')[0].split('#')[0];
	return decodeURIComponent(clean.split('/').pop() ?? '');
}

function scoreImageUrl(url) {
	if (url.includes('170.187.153.50')) return -5;
	let score = 0;
	if (url.includes('images.unsplash.com')) score += 2;
	if (/\/content\/images\/20\d\d\//.test(url) && !url.includes('/size/') && !url.includes('/format/')) {
		score += 6;
	}
	if (url.includes('/size/w1200/') || url.includes('/size/w960/')) score += 4;
	if (url.includes('/content/images/max/')) score += 1;
	if (url.includes('/format/webp/')) score -= 2;
	return score;
}

function collectImageUrls(html) {
	const urls = [];
	for (const match of html.matchAll(/(?:src|content)="([^"]+)"/g)) {
		const raw = decodeHtml(match[1]);
		if (
			raw.includes('/content/images/') ||
			raw.includes('images.unsplash.com') ||
			raw.includes('170.187.153.50/content/images/')
		) {
			urls.push(raw.startsWith('/') ? `https://caleblewallen.com${raw}` : raw);
		}
	}
	for (const match of html.matchAll(/srcset="([^"]+)"/g)) {
		for (const part of match[1].split(',')) {
			const raw = decodeHtml(part.trim().split(/\s+/)[0] ?? '');
			if (!raw.includes('/content/images/')) continue;
			urls.push(raw.startsWith('/') ? `https://caleblewallen.com${raw}` : raw);
		}
	}
	return urls;
}

async function loadGhostImages() {
	const map = new Map();
	const response = await fetch('https://caleblewallen.com/sitemap-posts.xml');
	if (!response.ok) return map;
	const xml = await response.text();
	const locs = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]);
	for (const loc of locs) {
		const page = await fetch(loc);
		if (!page.ok) continue;
		for (const url of collectImageUrls(await page.text())) {
			const base = imageBasename(url);
			if (!base || url.includes('170.187.153.50')) continue;
			const list = map.get(base) ?? [];
			if (!list.some((item) => item.url === url)) list.push({ score: scoreImageUrl(url), url });
			list.sort((a, b) => b.score - a.score);
			map.set(base, list);
		}
	}
	return map;
}

function resolveRemoteImage(url, ghostImages) {
	const base = imageBasename(url);
	const localish =
		url.startsWith('/static/images/') ||
		url.startsWith('/images/') ||
		url.startsWith('static/images/') ||
		url.includes('170.187.153.50/content/images/');
	if (localish) {
		const known = ghostImages.get(base);
		if (known?.length) return known.map((item) => item.url);
		if (/^photo-\d/.test(base)) {
			return [`https://images.unsplash.com/${base}?auto=format&fit=crop&w=1600&q=80`];
		}
		return [];
	}
	if (url.startsWith('https://caleblewallen.com/content/images/')) return [url];
	if (url.startsWith('https://images.unsplash.com/')) return [url];
	return [];
}

function localImageName(remoteUrl) {
	const base = imageBasename(remoteUrl).replace(/[^a-zA-Z0-9._-]/g, '_');
	if (/\.(png|jpe?g|gif|webp|svg)$/i.test(base)) return base;
	return `${base}.jpg`;
}

async function downloadImage(remoteUrl, filename) {
	const dest = path.join(imageDir, filename);
	if (fs.existsSync(dest) && fs.statSync(dest).size > 200) return filename;
	const response = await fetch(remoteUrl, { redirect: 'follow' });
	if (!response.ok) return null;
	const bytes = Buffer.from(await response.arrayBuffer());
	if (bytes.length < 200) return null;
	fs.writeFileSync(dest, bytes);
	return filename;
}

async function localizeImages(body, ghostImages) {
	const pattern = /!\[([^\]]*)]\(([^)]+)\)/g;
	let result = '';
	let last = 0;
	for (const match of body.matchAll(pattern)) {
		result += body.slice(last, match.index);
		last = match.index + match[0].length;
		const alt = match[1].trim();
		const url = (match[2].trim().split(/\s+/)[0] ?? '').replace(/^<|>$/g, '');
		if (!url) continue;
		const remotes = resolveRemoteImage(url, ghostImages);
		let filename = null;
		for (const remote of remotes) {
			filename = await downloadImage(remote, localImageName(remote));
			if (filename) break;
		}
		if (!filename) continue;
		result += `![${alt || 'Illustration'}](/images/${filename})`;
	}
	result += body.slice(last);
	return result;
}

async function main() {
const files = walk(sourceDir);
const parsed = files.map((file) => {
	const slug = path.basename(file, '.md');
	const raw = fs.readFileSync(file, 'utf8');
	const { data, body } = parseFrontmatter(raw);
	const author = data.Author || 'Caleb Lewallen';
	const fixture = author === 'Admin';
	return { file, slug, data, body, author, published: !fixture && data.Published === 'true' };
});
const publishedSlugs = new Set(parsed.filter((post) => post.published).map((post) => post.slug));

fs.mkdirSync(outDir, { recursive: true });
fs.mkdirSync(imageDir, { recursive: true });
const ghostImages = await loadGhostImages();
	console.log(`found ${ghostImages.size} images on caleblewallen.com`);
for (const existing of fs.readdirSync(outDir)) {
	if (existing.endsWith('.md')) fs.unlinkSync(path.join(outDir, existing));
}

const redirects = [];
let published = 0;

for (const post of parsed) {
	const { slug, data, body, author } = post;
	const isPublished = post.published;
	if (isPublished) published += 1;

	let nextBody = body.replace(/\[([^\]]+)]\([^)]*#\/portal\/signup\)/g, '$1');
	nextBody = nextBody.replace(/__GHOST_URL__\/([A-Za-z0-9-]+)\/?/g, (match, linked) => {
		if (publishedSlugs.has(linked)) return `/posts/${linked}`;
		return match;
	});
	nextBody = nextBody.replaceAll('__GHOST_URL__', 'https://caleblewallen.com');
	nextBody = await localizeImages(nextBody, ghostImages);
	nextBody = addMissingImageAlt(normalizeImages(nextBody)).replace(
		/\[\]\([^)]*\)/g,
		''
	)
		.replace(/\n{3,}/g, '\n\n')
		.trim();

	const date = data['Published Date'] || '';
	const robots = data.RobotsAllowed === 'false' ? false : true;
	const title = data['Page Name'] || slug;
	const topics = (data.Topics || 'product')
		.split(',')
		.map((topic) => topic.trim())
		.filter((topic) => topic === 'product' || topic === 'making' || topic === 'theology');
	const summary = summaryFrom(nextBody);
	nextBody = escapeBraces(nextBody);

	const frontmatter = [
		'---',
		`title: ${yamlString(title)}`,
		`published: ${isPublished}`,
		`date: ${yamlString(date)}`,
		`author: ${yamlString(author)}`,
		`topics: [${topics.join(', ')}]`,
		`robots: ${robots}`,
		`summary: ${yamlString(summary)}`,
		'---',
		''
	].join('\n');

	fs.writeFileSync(path.join(outDir, `${slug}.md`), `${frontmatter}${nextBody}\n`);
	if (isPublished) redirects.push(`/${slug} /posts/${slug} 301`);
}

fs.mkdirSync(path.dirname(redirectsPath), { recursive: true });
fs.writeFileSync(
	redirectsPath,
	`# Legacy Ghost and Go blog slugs\n${redirects.sort().join('\n')}\n`
);

fs.mkdirSync(path.dirname(nginxRedirectsPath), { recursive: true });
const nginx = redirects
	.sort()
	.map((line) => {
		const [from, to] = line.split(' ');
		return `rewrite ^${from}/?$ ${to} permanent;`;
	})
	.join('\n');
fs.writeFileSync(
	nginxRedirectsPath,
	`# Generated by scripts/migrate-posts.mjs — legacy root slugs to /posts/:slug\n${nginx}\n`
);

console.log(`migrated ${files.length} posts (${published} published) -> ${outDir}`);
}

main().catch((error) => {
	console.error(error);
	process.exit(1);
});
