# Bible Notes Journal

A contemplative space for Scripture study and personal reflection.

Live site: [biblenotesjournal.app](https://biblenotesjournal.app)

Bible Notes Journal is a Next.js app with an interactive knowledge graph, study notes, guided study plans, and prayer requests. It is operated by Poietes LLC and hosted as an Appwrite SSR site.

## Features

- **Interactive knowledge graph** - Visualize connections between Bible passages, themes, people, and places
- **Study notes** - Create and organize notes with automatic Bible reference detection
- **Smart linking** - Link notes to passages, themes, and related content
- **Study plans** - Guided weekly readings, including a New Testament plan and a Psalms plan
- **Prayer requests** - Keep private prayers and optionally share with the community
- **Progressive web app** - Installable, with offline-friendly caching

## Tech Stack

- **App:** Next.js, React, TypeScript, Tailwind CSS, hosted as an Appwrite SSR Site
- **Data and auth:** the same Appwrite project as the site
- **Visualization:** React Flow, D3.js
- **Editor:** TipTap
- **State management:** Zustand and TanStack Query

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- An Appwrite Cloud account (free tier available)

### Setup

1. Clone the repository

```bash
git clone https://github.com/MissionSync/BibleStudyTool.git
cd BibleStudyTool
```

2. Install dependencies

```bash
npm install
```

3. Set up Appwrite Cloud

- Go to <https://cloud.appwrite.io>
- Create a project
- Copy your Project ID and Database ID

4. Configure environment variables

Copy `.env.example` to `.env.local` and fill in:

```env
NEXT_PUBLIC_APPWRITE_ENDPOINT=https://cloud.appwrite.io/v1
NEXT_PUBLIC_APPWRITE_PROJECT_ID=<your-project-id>
NEXT_PUBLIC_APPWRITE_DATABASE_ID=<your-database-id>
```

See `.env.example` for optional variables such as the site URL, the support payment link, and the Cloudflare Web Analytics token.

5. Create database collections

In the Appwrite console, create a database and the collections the app expects:

- `notes`
- `graph_nodes`
- `graph_edges`
- `themes`
- `prayers`
- `feedback_responses`

Do not change live console settings from this repository. Collection names in code live in `src/lib/appwrite.ts`.

6. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

## Documentation

- [Integration guide](docs/INTEGRATION_GUIDE.md)
- [Knowledge graph implementation](docs/KNOWLEDGE_GRAPH_IMPLEMENTATION.md)
- [Knowledge graph README](docs/README_KNOWLEDGE_GRAPH.md)
- [Supporting components](docs/SUPPORTING_COMPONENTS_GUIDE.md)

## Project Structure

```md
src/
├── app/                    # Next.js app directory
│   ├── (site)/             # Marketing and signed-in app routes
│   ├── share/              # Public shared-note pages
│   └── api/                # API routes
├── components/
│   ├── graph/              # Knowledge graph components
│   ├── notes/              # Note-taking components
│   └── ui/                 # Shared UI, including the site footer
├── lib/
│   ├── appwrite.ts         # Appwrite client configuration
│   └── appwrite/           # Appwrite service modules
└── data/
    └── studyPlans/         # Guided study plan data
```

## Database Schema

The application uses these collections:

1. **notes** - User study notes with Bible references and tags
2. **graph_nodes** - Visual nodes (passages, themes, people, places, books)
3. **graph_edges** - Connections between nodes
4. **themes** - Predefined and custom study themes
5. **prayers** - Prayer requests
6. **feedback_responses** - Optional feedback responses

Collection IDs are defined in `src/lib/appwrite.ts`.

## Deployment

The Next.js app and its data live in one Appwrite project. Notes, the study map, auth, and the website are that same project, hosted as an Appwrite Site with server-side rendering.

In the Appwrite console, create a Site from this repository:

- Framework: Next.js
- Install command: `npm install`
- Build command: `npm run build`
- Output directory: `./.next`
- Rendering: server-side rendering

Set the public variables from `.env.example` (`NEXT_PUBLIC_APPWRITE_ENDPOINT`, `NEXT_PUBLIC_APPWRITE_PROJECT_ID`, `NEXT_PUBLIC_APPWRITE_DATABASE_ID`) to this project. Add the site hostname as a Web platform so login cookies match the site.

Server routes read the ephemeral Appwrite Sites key from the `x-appwrite-key` request header. For local `npm run dev`, they fall back to `APPWRITE_API_KEY` in `.env.local`. Do not commit that key. On the site, grant the dynamic key users read, databases read and write, and messages write.

### Optional support link

Create a Stripe Payment Link with "Let customers choose what to pay" and a $5 minimum, then set `NEXT_PUBLIC_STRIPE_SUPPORT_LINK`.

Next.js inlines public env vars at build time and only exposes names that start with `NEXT_PUBLIC_`. The footer reads the link from the `STRIPE_SUPPORT_LINK` constant in `src/lib/supportLink.ts`. If the variable is unset or empty, the link is not rendered. No Stripe secret key or SDK is required. Set the variable in the Appwrite Site environment before building so the footer can include it.

### Cloudflare Web Analytics

DNS for biblenotesjournal.app is gray-cloud, so Cloudflare cannot inject the Web Analytics beacon. The app adds the snippet in the shared page layouts when `NEXT_PUBLIC_CF_WEB_ANALYTICS_TOKEN` is set. An unset or empty value omits the beacon. The token is public by design. Do not commit a real value.

Cassidy creates the token in the Cloudflare dashboard under Web Analytics > Add a site (biblenotesjournal.app), sets it as an Appwrite Sites environment variable named `NEXT_PUBLIC_CF_WEB_ANALYTICS_TOKEN`, and redeploys. See the [Cloudflare Web Analytics get started guide](https://developers.cloudflare.com/web-analytics/get-started/).

`/share` is the only route with a Content-Security-Policy. That policy allows `https://static.cloudflareinsights.com` on `script-src` and `https://cloudflareinsights.com` on `connect-src`.

### Read-only collection export

`npm run export:collections` pages `notes`, `graph_nodes`, `graph_edges`, `themes`, `prayers`, and `feedback_responses` into a timestamped JSON file under `backups/`. It only lists documents. It does not create, update, or delete anything. If `feedback_responses` has not been created yet, that id is recorded as missing and the rest of the archive, including notes, is still written. Restore a downloaded archive into a new empty project before treating it as a proven copy. Do not import it into the live project. Auth users are not part of this export.

## Development

```bash
# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linting
npm run lint

# Run tests
npm test
```

## License

Copyright (c) 2026 Poietes LLC. All rights reserved. See [LICENSE](./LICENSE).

## Acknowledgments

- Built with [Next.js](https://nextjs.org)
- Powered by [Appwrite](https://appwrite.io)
- Visualization by [React Flow](https://reactflow.dev)
- Rich text editing with [TipTap](https://tiptap.dev)
