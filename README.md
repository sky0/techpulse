# TechPulse

A Medium-style publishing platform focused exclusively on technical writing — AI, frontend, backend, DevOps, security, mobile, and data science.

## Features

- **Home page** with hero, featured articles, latest stories, and writer profiles
- **Article reading** with Medium-inspired typography (serif body, clean layout)
- **Category browsing** — AI & ML, Frontend, Backend, DevOps, Security, Mobile, Data Science
- **Author profiles** with bio and article listings
- **Search** — filter articles by title, excerpt, tags, and category
- **Responsive design** with dark mode support
- **8 sample articles** from 5 tech writers

## Tech Stack

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS 4
- Static generation for fast loads

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

- `npm run dev` — Start development server
- `npm run build` — Production build
- `npm run start` — Start production server
- `npm run lint` — Run ESLint

## Project Structure

```
src/
├── app/              # Pages and routes
├── components/       # UI components
├── data/             # Articles and authors data
├── lib/              # Utilities
└── types/            # TypeScript types
```

## Routes

| Route | Description |
|-------|-------------|
| `/` | Home page |
| `/explore` | Search and browse all articles |
| `/article/[slug]` | Article detail |
| `/category/[slug]` | Category listing |
| `/author/[id]` | Author profile |
