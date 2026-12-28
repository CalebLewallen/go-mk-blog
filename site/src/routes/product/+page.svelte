<script lang="ts">
	import LensHome from '#lib/components/LensHome.svelte';
	import { postsFor } from '#lib/posts.ts';
	import { lensPages } from '#lib/themes.ts';
</script>

<LensHome copy={lensPages.product} posts={postsFor('product')} />
