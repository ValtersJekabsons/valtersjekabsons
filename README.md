# Valters Jēkabsons — Drift Driver #92

Static, dark-mode portfolio for Latvian drift driver Valters Jēkabsons. The site uses Astro to render pages at build time and Tailwind CSS for utilities. See [PROJECT_CONTEXT.md](./PROJECT_CONTEXT.md) for the site's goals, content boundaries, and page plans.

## Development

Requires Node.js `>=22.23.4`.

```sh
npm install
npx astro dev --background
```

Manage the local background server with `npx astro dev status`, `npx astro dev logs`, and `npx astro dev stop`.

Create a production build with:

```sh
npm run build
```

The static output is written to `dist/` and can be deployed to Cloudflare Pages or Vercel. The build fetches the latest nine full-length videos from YouTube's Videos tab, so it needs network access to YouTube. New videos appear after the next build and deployment. Set the production domain to `https://valtersjekabsons.lv`.
The production build includes `robots.txt`, `/sitemap.xml`, canonical metadata, and a noindex 404 page.

## Contact form

The contact form uses Formspree and is rendered when `PUBLIC_FORMSPREE_ENDPOINT` is configured at build time. Create a form in Formspree, copy its endpoint from the Integration page, and set it in a local `.env` file and in the deployment environment. See `.env.example` for the expected format. The direct email link remains available when the endpoint is not configured.

## Site structure

- `src/pages/` contains the home, about, car, videos, photos, partners, and contact pages.
- `src/layouts/Layout.astro` provides shared navigation, accessibility, metadata, Open Graph, and Person structured data.
- `src/data/driver.ts` is the typed source for confirmed driver and team details.
- `src/assets/homebackground.jpg` is the locally optimized homepage hero photo.
- `src/styles/global.css` contains the Tailwind entry point and shared visual system.

The photo gallery is intended for hand-picked local images. Video selections, car build details, race results, and audience metrics should be added only when verified information and assets are supplied. Formspree handles the contact form without a site backend; no other application functionality is in scope.
