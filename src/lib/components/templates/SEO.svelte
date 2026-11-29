<script>
  const { seo } = $props()
</script>

<svelte:head>
  <title>{seo.title} • Blog • LrgEgg</title>
  <meta name="description" content={seo.description} />
  <meta property="og_site_name" content={seo.url} />
  <meta property="og:url" content={seo.fullURL} />
  <meta property="og:type" content="website" />
  <meta property="og:title" content="{seo.title}" />
  <meta property="og:description" content={seo.description} />
  <meta property="og:image" content={seo.image} />
  <meta name="twitter:card" content="summary_large_image" />
  <meta property="twitter:domain" content={seo.url} />
  <meta property="twitter:url" content={seo.fullURL} />
  <meta name="twitter:title" content={seo.title} />
  <meta name="twitter:description" content={seo.description} />
  <meta name="twitter:image" content={seo.image}>
  {@html `<script type="application/ld+json">{
   "@context": "https://schema.org",
   "@type": "Website",
   "name": "${seo.title} • ${seo.url}",
   "url": "${seo.fullURL}",
   "logo": ${seo.image}  
   }</script>`}
</svelte:head>