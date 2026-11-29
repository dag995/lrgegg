export async function GET() {

  const urls = [
    'https://www.lrgegg.com/',
    'https://www.lrgegg.com/about',
    'https://www.lrgegg.com/who',
    'https://www.lrgegg.com/services',
    'https://www.lrgegg.com/work',
    'https://www.lrgegg.com/contact',
    'https://www.lrgegg.com/blog',
  ]

	return new Response(
		`<?xml version="1.0" encoding="UTF-8" ?>
		<urlset
			xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
			xmlns:xhtml="http://www.w3.org/1999/xhtml"
			xmlns:mobile="http://www.google.com/schemas/sitemap-mobile/1.0"
			xmlns:news="http://www.google.com/schemas/sitemap-news/0.9"
			xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"
      xmlns:video="http://www.google.com/schemas/sitemap-video/1.1"
		>
			${urls.map(u => `<url>
        <loc>${u}</loc>
        <lastmod>2026-08-09T09:19:00+00:00</lastmod>
        <image:image>
          <image:loc>https://www.lrgegg.com/images/placeholder.png</image:loc>
        </image:image>
      </url>`)}
		</urlset>`.trim(),
		{
			headers: {
				'Content-Type': 'application/xml'
			}
		}
	);
}