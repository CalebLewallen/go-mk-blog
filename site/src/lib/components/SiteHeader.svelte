<script lang="ts">
	import { lensOrder, lensPages, type Lens } from '#lib/themes.ts';

	let { lens }: { lens: Lens } = $props();
</script>

<header class="site-header">
	<a class="brand" href="/">
		<img src="/logo.png" alt="Caleb Lewallen" width="427" height="130" />
	</a>
	<nav aria-label="Topics">
		<ul class="lens-nav">
			{#each lensOrder as id (id)}
				<li>
					<a
						href={lensPages[id].href}
						aria-current={lens === id ? 'page' : undefined}
					>
						{lensPages[id].label}
					</a>
				</li>
			{/each}
		</ul>
	</nav>
</header>
