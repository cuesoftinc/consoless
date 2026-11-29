# Consoless

> **Describe it. Play it. Share it.**

Consoless is an open-source platform where anyone can make a game by describing it. You type "a falling-block puzzle on a handheld with a green screen", pick a look, and play the result in your browser within minutes. Each follow-up message ("make the blocks fall faster", "switch to an arcade cabinet") edits the same game and saves a new version. Finished games can be published to a public link, played by anyone and remixed.

**Where it stands today:** this is the plan, and the hosted web app is a demo on a mock API. Prompts are not turned into real games yet, playing in the browser is not live, and nothing is published to a real public link; see [Where things stand](#where-things-stand).

The platform has two layers:

- **An open-source game engine** (MIT): a TypeScript runtime, one game format and console styles defined as data. Every generated game is written against it, so you can read the code, change it and keep building locally.
- **A hosted service** run by CueLABS™: it turns prompts into games, checks and previews them, and stores, versions and publishes them.

![Status](https://img.shields.io/badge/Status-Phase_0-blue)
![Tech](https://img.shields.io/badge/Tech-Next.js_|_Go_|_Python-0ff0fc)
![License](https://img.shields.io/badge/License-MIT-e94560)

---

## Roadmap

| Stage | What you can make |
| --- | --- |
| **1. Retro & 2D** | Puzzles, platformers, shooters and top-down adventures in a console style (handheld, 8-bit and 16-bit home console, arcade cabinet, modern), played in the browser |
| **2. 3D** | Games with scenes, cameras, lighting, physics, models and characters, played in the browser |
| **3. Installable** | Any Consoless game packaged as a desktop app for Windows, macOS and Linux |

### Where things stand

The repository is in **Phase 0**: the earlier console-rental prototype has been retired, and the new direction is recorded in [`docs/decisions.md`](docs/decisions.md) (C-1 to C-4).

- **Design.** The designs for all three stages are in Figma and are the basis for the web build (C-5): [`docs/design.md`](docs/design.md) holds the tokens, components and prototype journeys, and [`docs/pages.md`](docs/pages.md) lists every screen. The Stage 1 screens are built from them: the landing page, sign-in, the Arcade, My Games, the Studio and Settings. They run against a mock API until the engine and the backend exist.
- **Architecture.** The system design is in [`docs/system-design.md`](docs/system-design.md) (open [`docs/system-design.html`](docs/system-design.html) for the diagrams). It was ratified on 2026-10-30 (S-1 to S-26 in [`docs/decisions.md`](docs/decisions.md)).

---

## Architecture

```mermaid
flowchart TB
  browser[Browser] --> web[web · Next.js]
  web --> common[api/common · Go · CRUD owner]
  common --> pg[(Postgres)]
  common <--> bus[[Shared Kafka bus]]
  bus <--> generate[api/generate · Python · model calls]
  bus <--> verify[api/verify · Python · checks every version]
  browser -. sandboxed iframe .-> play[Play origin · separate domain]
```

- `api/common` owns all data: users, projects, versions, publishing and leaderboards.
- `api/generate` makes every model call (Gemini through Vertex AI), applies the content and IP policy, and moderates games before publishing.
- `api/verify` type-checks and runs each version headlessly before anyone sees it. It holds no model credentials.
- Generated games only ever run on a separate play origin, never on the main site.

See the [system design](docs/system-design.md) for services, data ownership, flows and open questions.

---

## Repository structure

| Path | Contents |
| --- | --- |
| [`web/`](web/) | Next.js App Router app: the landing page (`/`), sign-in (`/signin`), the Arcade (`/arcade`), My Games (`/dashboard`), the Studio (`/dashboard/studio/{id}`) and Settings (`/dashboard/settings`) |
| [`docs/`](docs/) | Overview, setup, decisions register, system design, design contract and screen inventory. Published at [cuesoft.gitbook.io/consoless](https://cuesoft.gitbook.io/consoless) |
| [`.cuelabs/project.yaml`](.cuelabs/project.yaml) | CueLABS project manifest: which surfaces are active or planned |

`engine/` and the `api/` services are planned; they are created when their phase starts.

---

## Getting started

### Prerequisites

- **Node.js** 24 (see [`web/.nvmrc`](web/.nvmrc))
- **npm**

### Run with Docker

```bash
git clone https://github.com/cuesoftinc/consoless.git
cd consoless && make up
```

Open `http://localhost:3000`. The stack is the web app in TEST_MODE for now; the engine and the services join the same file as they are built.

### Run locally

```bash
git clone https://github.com/cuesoftinc/consoless.git
cd consoless && make web-dev
```

Open `http://localhost:3000` and choose Sign in. In TEST_MODE, "Continue with Google" signs you in as a local test user without contacting Google.

### Test

```bash
make web-verify
```

---

## Contributing

Contributions to the engine, console styles and the generation pipeline are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md) and the [Code of Conduct](CODE_OF_CONDUCT.md) first. Report security issues as described in [SECURITY.md](SECURITY.md).

Questions about the hosted service go to [cuelabs.cuesoft.io](https://cuelabs.cuesoft.io).

## License

[MIT](LICENSE).
