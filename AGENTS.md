## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Project guidance

- Read `PROJECT_CONTEXT.md` before making site changes, and read `CONTENT_GUIDE.md` before writing or editing user-facing copy.
- Keep the site a static Astro frontend. Web3Forms powers the contact form; do not add a backend or other functionality without being asked.
- Use only confirmed driver, car, event, audience, and partner details. Leave clear placeholders where facts or media have not been supplied.
- Present partnerships as a genuine exchange of value. Do not invent audience numbers, reach, engagement, race results, or partner benefits.
- Keep media curated: videos should link to Valters' YouTube channel, and gallery photos should be hand-picked rather than scraped or embedded from Instagram.
- Put styles in the shared `src/styles/global.css` stylesheet and follow its existing patterns; do not add page-local styles.
- Preserve the current page layout and visual design by default. Change the look only when explicitly requested, and keep narrowly scoped requests (such as adding paragraph spacing) limited to that change.
- Follow the existing shared layout patterns in `src/layouts/`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
