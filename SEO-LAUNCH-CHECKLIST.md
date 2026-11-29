# SEO launch checklist

The canonical production domain is https://smilecroatia.net/ (without www).

## Already prepared in the app
- Descriptive homepage title and meta description.
- Open Graph and Twitter preview metadata.
- Route-level title, description and robots metadata.
- Canonical URL handling.
- Inquiry flow pages marked noindex.

## Domain and launch checks
- [x] Use `https://smilecroatia.net/` in `index.html` and `src/router.ts`.
- [x] List only public canonical `.net` URLs in `public/sitemap.xml`; exclude inquiry steps.
- [x] Reference the `.net` sitemap in `public/robots.txt`.
- [ ] Verify `smilecroatia.net` in Google Search Console and submit the sitemap.
- [ ] Inspect live homepage and treatment URLs and request indexing after deployment.
- [ ] Verify HTTPS and redirects from alternate hosts (including www and .com, if owned).
- [ ] Add accurate business contact details and organization structured data after confirmation.

## Important
The current app is a Vue single-page application. Route metadata is updated in the browser, but social preview crawlers and some search crawlers may primarily read the initial HTML. For stronger per-page search snippets and social previews, consider prerendering the public homepage and treatment pages at build time. Do not invent clinic credentials, reviews, prices, addresses or medical claims for SEO.
