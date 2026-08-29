# TechPulse

A Medium-style publishing platform focused exclusively on technical writing — AI, frontend, backend, DevOps, security, mobile, and data science.

Social features (claps, follows, bookmarks, drafts) persist in **PostgreSQL**.

## Database

PostgreSQL 16 + Prisma. Copy `.env.example` to `.env` and set `DATABASE_URL`.

```bash
# local Postgres, then:
npx prisma db push
npm run db:seed
```

## Features

- Sign in / sign up (demo accounts, including staff writers)
- Write, save drafts, and publish stories
- Claps (hold to add up to 50, like Medium)
- Responses (comments) with claps
- Follow writers, topics, and **publications**
- For you / Following / Featured feeds (muted writers are hidden from For you)
- Bookmarks, named reading lists, highlights, and **reading history**
- Profile **activity** (claps / highlights / responses; can be hidden in Settings)
- Mute writers from their profile
- Reading progress bar, share, related stories
- Notifications, writer stats, and profile settings
- **Members-only** stories (free demo membership)
- Search, tags, categories, author profiles, **trending**
- About / Help / Privacy

Not included (Medium business products): paid subscriptions, Partner Program payouts, audio narration, and official apps.

## Getting Started

```bash
npm install
npx prisma db push
npm run db:seed
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Docker

See **[DOCKER.md](./DOCKER.md)**.

```bash
docker compose up --build
docker compose --profile seed run --rm seed
```

## Deploy on Hostinger

Full steps: **[HOSTINGER.md](./HOSTINGER.md)**

- **Node.js web app (recommended):** hPanel → Websites → Add Website → Node.js web app. Import this GitHub repo. Framework `next`, Node **20+**, build `build`, output `.next`.
- **Shared hosting:** `npm run build:static`, then upload the contents of `out/` to `public_html`.
- **Zip upload:** `npm run pack:hostinger` and upload `techpulse-hostinger.zip` in hPanel.
