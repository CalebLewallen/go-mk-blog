// See https://svelte.dev/docs/kit/types#app.d.ts
declare global {
	namespace App {
		interface PageData {
			lens?: 'all' | 'product' | 'making' | 'theology';
			title?: string;
			summary?: string;
			robots?: boolean;
		}
		// interface Error {}
		// interface Locals {}
		// interface PageState {}
		// interface Platform {}
	}
}

export {};
