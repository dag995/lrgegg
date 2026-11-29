<script>
	import { page } from '$app/state'
	import { Header, Footer } from '#lib/components/templates'

	let { children } = $props()

</script>

<svelte:head>
	<script async src="https://www.googletagmanager.com/gtag/js?id=G-CFV488BR01"></script>
		<script>
			window.dataLayer = window.dataLayer || [];
			function gtag(){dataLayer.push(arguments);}
			gtag('js', new Date());
			gtag('config', 'G-CFV488BR01');
		</script>
	<title>LrgEgg • Bristol</title>
</svelte:head>

<main 
	class="{(page.url.pathname).replace('/', '') === '' ? 'home' : (page.url.pathname).replace('/', '')}_page"
	style="
		min-height:100vh;
		--theme-color: #0b3e40; 
		--theme-red: #ffb757; 
		--secondary-color: #062e4b; 
		--background: #E6EEF4; 
		--background-color: #FFF;"
>

	<Header />
	
	<div id="content">
		{@render children?.()}
	</div>
	
	<Footer />
</main>