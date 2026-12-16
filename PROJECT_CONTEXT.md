# Project context

## Purpose

Build my static portfolio as Valters Jēkabsons, Latvian drift driver #92. The site should introduce me, tell my story, show my car and curated media, and explain practical ways a brand can work with me.

## Confirmed profile details

- Name: Valters Jēkabsons; race number 92
- Country: Latvia
- Team: Brokesports, a motorsport team I drive with and one of my partners
- Class: Street, a drift-series class. LAF is the Latvian Automobile Federation, Latvia's national motorsport governing body.
- Started drifting in 2020, with no prior racing background
- My public channels: Instagram `@vjekabsons` and YouTube `@valtersjekabsons`

## Confirmed partnership options

- Paddock banners and booths
- Giveaways at events
- Logo placement on the drift car, which may appear in event photos and videos
- Social posts that tag a partner, feature its product, or include contests

## Product and technical direction

- The site is a static Astro frontend, styled with Tailwind CSS and shared styles in `src/styles/global.css`.
- Formspree powers the Contact page form as the site's only real application functionality. The static form is rendered only when `PUBLIC_FORMSPREE_ENDPOINT` is configured at build time; a direct `mailto:` link remains available regardless.
- Keep pages usable without a server-side application. Do not add a backend or unrelated interactive features.
- Keep the existing shared layout, metadata, accessibility, and navigation patterns.

## Page direction

- **Car:** Show the same BMW E46 328Ci developing season by season from 2022 to 2026, newest year first. Present each year's confirmed upgrades as text alongside its supplied year-specific photo, with the setup summary above the timeline. Confirmed setup: M52TUB28 engine, five-speed ZF manual transmission, usually a 3.23 differential, and 205/45 R16 tyres selected to meet the series' 205 mm tyre-width limit after trying 15-, 16- and 17-inch wheels.
- **Videos:** Show the latest nine full-length videos from my YouTube Videos tab at Astro build time, excluding Shorts. The page remains static and updates on the next successful build/deployment; it does not fetch at runtime.
- **Contact:** A straightforward way to contact me via a Formspree form (when configured) or a direct email link, plus social profiles. Do not show a nonfunctional form before the Formspree endpoint is configured.

## Media and content status

My local assets include a homepage background, profile photo, car photo, collaboration photo, year-specific car photos for 2022–2026, and supplied gallery photos in `src/assets/photos/`. Keep the originals and let Astro optimize images when they are displayed. Add other imagery only when I supply it; media pages should use clear, neutral empty states rather than fabricated examples or broken image slots.
