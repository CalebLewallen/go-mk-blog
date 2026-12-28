export type Lens = 'all' | 'product' | 'making' | 'theology';
export type Topic = Exclude<Lens, 'all'>;

export type LensPage = {
	id: Lens;
	href: string;
	label: string;
	headline: string;
	lede: string;
	section: string;
	empty: string;
};

export const lensPages: Record<Lens, LensPage> = {
	all: {
		id: 'all',
		href: '/',
		label: 'Everything',
		headline: 'Hard lessons, made things, and longer thoughts.',
		lede: 'Product, 3D printing, and theology. Pick a lens, or stay and read everything.',
		section: 'Latest',
		empty: 'No posts yet.'
	},
	product: {
		id: 'product',
		href: '/product',
		label: 'Product',
		headline: 'Product and code.',
		lede: 'Decisions, systems, and the arguments behind how software gets built.',
		section: 'In this lens',
		empty: 'No product posts yet.'
	},
	making: {
		id: 'making',
		href: '/making',
		label: 'Making',
		headline: 'Making.',
		lede: '3D printing and the shop. This shelf is ready when the posts are.',
		section: 'In this lens',
		empty: 'Nothing filed under making yet.'
	},
	theology: {
		id: 'theology',
		href: '/theology',
		label: 'Theology',
		headline: 'Theology.',
		lede: 'Belief, practice, and the texts that shape them.',
		section: 'In this lens',
		empty: 'Nothing filed under theology yet.'
	}
};

export const lensOrder: Lens[] = ['all', 'product', 'making', 'theology'];

export function isTopic(value: string): value is Topic {
	return value === 'product' || value === 'making' || value === 'theology';
}
