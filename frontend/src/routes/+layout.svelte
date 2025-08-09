<script lang="ts">
	import favicon from '$lib/assets/favicon.svg';
	import { page } from '$app/stores';

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<header class="main-header">
	<div class="container">
		<div class="header-content">
			<div class="logo">
				<h1><a href="/">IoT Monitor</a></h1>
			</div>
			<nav class="main-nav">
				<a 
					href="/site" 
					class="nav-link" 
					class:active={$page.url.pathname.startsWith('/site')}
				>
					Sites
				</a>
				<a 
					href="/leituras" 
					class="nav-link" 
					class:active={$page.url.pathname === '/leituras'}
				>
					Leituras
				</a>
			</nav>
		</div>
	</div>
</header>

<main class="main-content">
	{@render children?.()}
</main>

<style>
	:global(body) {
		margin: 0;
		padding: 0;
		background-color: #f8fafc;
		font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
	}

	.main-header {
		background: white;
		border-bottom: 1px solid #e2e8f0;
		box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
		position: sticky;
		top: 0;
		z-index: 100;
	}

	.container {
		max-width: 1200px;
		margin: 0 auto;
		padding: 0 2rem;
	}

	.header-content {
		display: flex;
		align-items: center;
		justify-content: space-between;
		height: 64px;
	}

	.logo h1 {
		margin: 0;
		font-size: 1.5rem;
		font-weight: 700;
	}

	.logo a {
		color: #1f2937;
		text-decoration: none;
	}

	.logo a:hover {
		color: #3b82f6;
	}

	.main-nav {
		display: flex;
		gap: 2rem;
		align-items: center;
	}

	.nav-link {
		color: #6b7280;
		text-decoration: none;
		font-weight: 500;
		padding: 0.5rem 1rem;
		border-radius: 6px;
		transition: all 0.2s ease;
	}

	.nav-link:hover {
		color: #3b82f6;
		background-color: #f1f5f9;
	}

	.nav-link.active {
		color: #3b82f6;
		background-color: #eff6ff;
		font-weight: 600;
	}

	.main-content {
		min-height: calc(100vh - 64px);
	}

	@media (max-width: 768px) {
		.container {
			padding: 0 1rem;
		}

		.header-content {
			height: 56px;
		}

		.logo h1 {
			font-size: 1.25rem;
		}

		.main-nav {
			gap: 1rem;
		}

		.nav-link {
			padding: 0.375rem 0.75rem;
			font-size: 0.875rem;
		}

		.main-content {
			min-height: calc(100vh - 56px);
		}
	}
</style>
