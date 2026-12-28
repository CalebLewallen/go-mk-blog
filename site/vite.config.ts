import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { escapeSvelte, mdsvex } from 'mdsvex';
import rehypeSlug from 'rehype-slug';
import { createHighlighter } from 'shiki';
import { defineConfig } from 'vite';

const highlighter = await createHighlighter({
	themes: ['github-dark'],
	langs: [
		'bash',
		'css',
		'go',
		'html',
		'javascript',
		'json',
		'markdown',
		'plaintext',
		'python',
		'sql',
		'typescript',
		'yaml'
	]
});

const langAliases: Record<string, string> = {
	'': 'plaintext',
	text: 'plaintext',
	plain: 'plaintext',
	sh: 'bash',
	shell: 'bash',
	zsh: 'bash',
	py: 'python',
	js: 'javascript',
	ts: 'typescript',
	yml: 'yaml',
	md: 'markdown'
};

function highlight(code: string, lang = ''): string {
	const requested = (langAliases[lang.trim().toLowerCase()] ?? lang.trim().toLowerCase()) || 'plaintext';
	const loaded = new Set(highlighter.getLoadedLanguages());
	const use = loaded.has(requested) ? requested : 'plaintext';
	return highlighter.codeToHtml(code, { lang: use, theme: 'github-dark' });
}

export default defineConfig({
	plugins: [
		sveltekit({
			compilerOptions: {
				// Force runes mode for app components. Markdown stays on auto so mdsvex output can compile.
				runes: ({ filename }) => {
					if (filename.split(/[/\\]/).includes('node_modules')) return undefined;
					if (filename.endsWith('.md') || filename.endsWith('.svx')) return undefined;
					return true;
				}
			},
			adapter: adapter({
				pages: 'build',
				assets: 'build',
				strict: true
			}),
			preprocess: [
				mdsvex({
					extensions: ['.svx', '.md'],
					highlight: {
						highlighter: (code, lang) => `{@html \`${escapeSvelte(highlight(code, lang ?? ''))}\` }`
					},
					rehypePlugins: [rehypeSlug]
				})
			],
			extensions: ['.svelte', '.svx', '.md']
		})
	]
});
