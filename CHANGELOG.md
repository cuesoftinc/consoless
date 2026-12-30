# Changelog

All notable changes to Consoless are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/).

## [Unreleased]

### Added

- `.gitattributes` keeps shell scripts LF, matching the shared template (#26).
- Docs pages for the roadmap, the API surface, and deployment and self-hosting, so every docs link in the footer resolves. `/docs/api` redirects to the API page.
- A Community section on the landing page: the Discord channel, the public roadmap and CueLABS.
- A branded error page, the web app manifest, and placeholder favicon, touch icon and social-card images (drawn by `web/scripts/generate-brand-assets.mjs` until the official mark arrives).
- The landing page shows the commands to run Consoless yourself, in a copyable block with Docker Compose and npm tabs.
- `docker-compose.yml` and `web/Dockerfile`, so `docker compose up --build -d` (or `make up`) starts the web app.
- The Studio at `/dashboard/studio/{id}`: chat with live build status, a preview in the console frame, versions with preview and restore, a console-style switch, a code view with checked hand edits, and publishing for review.
- New game at `/dashboard/studio/new`, and games in My Games now open in the Studio.
- Mock API for the Studio: projects, generations, versions, restore, file edits with checks, and publish.
- The Arcade at `/arcade`: published games with search and a console-style filter, open to everyone.
- Game pages at `/arcade/{slug}`: the console frame, the prompt that made the game, the leaderboard, share, report and remix. Remixing needs an account and creates a draft in My Games.
- Mock API for the Arcade: games, scores, reports and remix.
- My Games at `/dashboard`: the user's games with their status, and rename, unpublish and delete (delete asks for the username).
- Settings at `/dashboard/settings`: Profile, Appearance and Data and privacy, including account deletion.
- The signed-in app bar with today's generations and the account menu, and the one-time 16-or-older check for creators.
- Mock API for `/me` and `/projects`, with state kept per test user so end-to-end journeys run in parallel.
- Landing page rebuilt from the designs: the marketing navigation and footer, hero, how it works, console style picker, example games, a contributor band, hosted and self-hosted options and an FAQ, in Light and Dark.
- Sign-in page at `/signin`. Signed-out visitors to the dashboard are sent there, and signed-in visitors skip it.
- `sitemap.xml`, and analytics events for the landing page that queue locally until an analytics endpoint is configured.
- GitBook setup: `.gitbook.yaml`, the `docs/SUMMARY.md` navigation, and the overview and setup pages.
- Web component library: 35 components in `web/src/components/ui/`, built from the design tokens with a test file each, and a dev-only gallery at `/dev/components`.
- Web foundations: semantic design tokens with Light as the default theme and a Dark mode, the theme provider and toggle, the mock server base with a reset route, a request hook for controllers, and an HTTP client that sends bearer tokens and idempotency keys.
- Decision C-5: the Figma designs are the basis for the web build.
- Design contract (`docs/design.md`) and screen inventory (`docs/pages.md`) for the Figma designs of all three stages, which await sign-off.
- Decisions D-1 to D-5: semantic colour tokens, light as the default theme, the typefaces, placeholder brand assets and one design file.
- Ratified system design (S-1 to S-26) for the prompt-to-game platform (`docs/system-design.md`, `.json`, `.html`).
- Decisions C-1 to C-4: the new product direction, the retired prototype, Google sign-in only, and design-first UI.
- A single "Continue with Google" sign-in button.

- CueLABS project manifest, decision register and community health files.
- Next.js web app in `web/`, ported from the Vite prototype with every screen kept.
- Server routes for AI coaching and lobby messages through the Cuesoft Gemini proxy.
- Firebase App Hosting configuration for consoless.cuesoft.io.

### Fixed

- The hosted site now builds in TEST_MODE, so the dashboard loads from the mock API instead of failing with "We could not load your account".
- The selected version row and the game card link pass the accessibility checks.
- Design token colours now reach Tailwind: the colour utilities (`bg-bg-base`, `text-text-primary` and the rest) were missing from the theme mapping.

### Changed

- Every page says that Consoless is a demo and that prompts do not make real games yet, and the texts describe what is planned as planned.
- README rewritten for the prompt-to-game direction.
- Landing page copy describes making games instead of renting consoles; layouts are unchanged until the Figma designs land.
- Leaderboard seed data uses original game names instead of trademarked titles.
- Charts drawn in SVG from design tokens; recharts removed.
- Every colour comes from a design token.

### Removed

- The prototype's hub and ratings leaderboard. The leaderboard is now per game, on the game page.
- Console rentals, the streaming session, the wallet, tournaments and the commercial game library.
- The AI coaching and lobby routes, the Gemini proxy client and `GEMINI_PROXY_*` variables. Model calls move to the backend.
- The email and password sign-in form.

### Security

- The Gemini key no longer ships in the browser bundle.
