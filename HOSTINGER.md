# Hostinger deployment

TechPulse can go live on Hostinger in two ways.

**Use Node.js web app** if your plan includes [Hostinger Node.js hosting](https://www.hostinger.com/web-apps-hosting/nextjs-hosting) (recommended).  
**Use static files** if you only have shared hosting (`public_html`).

This repo cannot log into your Hostinger account. After you connect GitHub or upload the zip, Hostinger builds and starts the site.

---

## Option 1 — Node.js web app (recommended)

Hostinger builds Next.js in **standalone server mode**. Do not set `output: "export"` for this path.

### hPanel steps

1. Log in to [hPanel](https://hpanel.hostinger.com).
2. Open **Websites** → **Add Website**.
3. Choose **Node.js web app**.
4. Pick one source:
   - **Import Git repository** (best): connect GitHub, select this repo, deploy the branch you want.
   - **Upload archive**: use `techpulse-hostinger.zip` from `npm run pack:hostinger`.
5. Confirm settings:

   | Field | Value |
   | --- | --- |
   | Application type / framework | `next` |
   | Node.js version | **20** or newer |
   | Root directory | `/` (repo root) |
   | Build script | `build` |
   | Output directory | `.next` |
   | Entry file | leave empty (ignored for Next.js) |

6. Add environment variable `DATABASE_URL` pointing at a PostgreSQL instance (Hostinger managed DB or an external provider). Then run `npx prisma db push && npm run db:seed` once, or add that to the build command: `prisma db push && prisma db seed && next build`.

7. Click **Deploy**.
7. Point your domain at the new website (hPanel → **Domains**).

Every push to the connected branch triggers a rebuild.

### GitHub

The app must live in a GitHub repo Hostinger can access. Push `cursor/tech-blog-platform-d40e` (or `main`) then select that branch in hPanel.

---

## Option 2 — Shared hosting (`public_html`)

Shared hosting does not run Node. Export static HTML and upload it.

```bash
npm ci
npm run build:static
```

That writes the site to `out/`.

1. In hPanel open **Files** → **File Manager**.
2. Go to `public_html` (or a subdomain folder).
3. Upload **the contents** of `out/` (including `.htaccess`), not the `out` folder itself.
4. Visit your domain.

Or deploy over FTP with GitHub Actions: copy `.github/workflows/hostinger-ftp.yml`, then add repository secrets:

- `FTP_SERVER` — host from hPanel → **FTP Accounts** (often `ftp.yourdomain.com`)
- `FTP_USERNAME`
- `FTP_PASSWORD`
- `FTP_SERVER_DIR` — usually `public_html/`

---

## Option 3 — VPS

SSH into the VPS, install Node 20+, clone the repo, then:

```bash
cd techpulse
npm ci
npm run build
npm start
```

Keep it running with PM2:

```bash
npm i -g pm2
pm2 start npm --name techpulse -- start
pm2 save
pm2 startup
```

Put Nginx in front and proxy to port 3000. Attach SSL with Hostinger or Certbot.

---

## Option 4 — Docker

On a VPS (including Hostinger VPS) with Docker:

```bash
docker compose up --build -d
docker compose --profile seed run --rm seed
```

Details: **[DOCKER.md](./DOCKER.md)**. Point Nginx (or Hostinger’s proxy) at port 3000.

---

## After it is live

Stories, accounts, claps, follows, and lists live in **PostgreSQL**. Shared-hosting static export cannot use the database — use Node.js web app or a VPS with `DATABASE_URL`.
