# Docker deployment

Run TechPulse with PostgreSQL using Compose.

```bash
docker compose up --build
docker compose --profile seed run --rm seed
```

App: [http://localhost:3000](http://localhost:3000)

- `db` is PostgreSQL 16.
- `migrate` runs `prisma db push` once the database is healthy.
- `app` is a Next.js standalone production server on port 3000.
- `seed` (optional profile) loads demo writers, stories, and publications.

Build sets `DOCKER=1` so Next.js emits standalone output. Override `DATABASE_URL` if Postgres is hosted elsewhere.
