# Md Zaid Hassan — Portfolio (PERN Stack)

LIVE LINK: https://portfolio-acmem4.vercel.app/

A full-stack portfolio built on **P**ostgreSQL, **E**xpress, **R**eact and **N**ode.js.

- Editorial, minimal design with an interactive 3D "stack" visualization in the hero
  (react-three-fiber), scroll reveals (Framer Motion), and a mono/serif type system.
- Every page (Home, About, Services, Work, Contact) pulls real content from the database
  through a REST API — nothing is hardcoded in the components.
- A password-protected `/admin` dashboard lets you edit your profile, add/edit/delete
  projects and services, and read contact-form messages — **no code changes needed** to
  update your content later.
- Security basics included: Helmet, CORS allow-list, rate limiting on login and the
  contact form, JWT auth with bcrypt-hashed passwords, and server-side input validation.

```
zaid-portfolio/
├── server/     Express API + PostgreSQL (schema, seed script, routes)
└── client/     React app (Vite + Tailwind v4 + Framer Motion + react-three-fiber)
```

## 1. Prerequisites

- Node.js 18+
- A PostgreSQL database — any of these work and have a free tier:
  [Neon](https://neon.tech), [Railway](https://railway.app), [Render](https://render.com),
  or a local Postgres install.

## 2. Backend setup

```bash
cd server
cp .env.example .env
```

Edit `.env`:
- `DATABASE_URL` — your Postgres connection string.
- `DATABASE_SSL` — `true` for Neon/Render/Railway, `false` for a local database.
- `JWT_SECRET` — replace with a long random string (e.g. `openssl rand -hex 32`).
- `ADMIN_EMAIL` / `ADMIN_PASSWORD` — the login you'll use for `/admin`. **Change the
  password from the placeholder before seeding.**
- `CLIENT_ORIGIN` — the URL your React app runs on (defaults to `http://localhost:5173`).

Install, create the schema, and seed your real content:

```bash
npm install
npm run db:init    # creates all tables
npm run db:seed     # loads your profile, skills, services, projects, experience + admin login
npm run dev          # starts the API on http://localhost:5000
```

Everything in `src/db/seed.js` is your actual content (bio, projects, services, experience,
achievements). Edit that file and re-run `npm run db:seed` any time — or, once the site is
live, just use the `/admin` dashboard instead.

## 3. Frontend setup

```bash
cd client
cp .env.example .env    # VITE_API_URL should point at your running API
npm install
npm run dev              # starts the site on http://localhost:5173
```

Visit `http://localhost:5173`. Your résumé PDF and profile photo are already in
`client/public/` (`resume-md-zaid-hassan.pdf`, `profile.jpg`) — replace either file
(keep the same filename) any time you want to swap them.

## 4. Using the admin dashboard

Go to `/admin/login` and sign in with the `ADMIN_EMAIL` / `ADMIN_PASSWORD` you set in
`server/.env`. From there you can:

- **Messages** — read what people send through your contact form.
- **Projects** — add new ones, edit existing ones, mark which show up as "featured" on
  the homepage, reorder them.
- **Services** — edit your 10 services or add new ones.
- **Profile** — update your bio, tagline, contact details, and achievements list, all
  without redeploying any code.

## 5. Deploying it for real

**Database:** create a free Postgres instance on [Neon](https://neon.tech) (recommended —
generous free tier, works well with serverless hosts). Copy the connection string into
`DATABASE_URL` on your backend host.

**Backend (`server/`):** deploy to [Render](https://render.com) or
[Railway](https://railway.app):
1. New Web Service → point at this repo's `server/` folder.
2. Build command: `npm install`. Start command: `npm start`.
3. Add all the environment variables from `.env` in the host's dashboard.
4. After the first deploy, run `npm run db:init && npm run db:seed` once (Render/Railway
   both offer a one-off shell/job runner for this) to set up your tables and admin login.

**Frontend (`client/`):** deploy to [Vercel](https://vercel.com):
1. New Project → point at this repo's `client/` folder.
2. Framework preset: Vite. Build command: `npm run build`. Output dir: `dist`.
3. Set `VITE_API_URL` to your deployed backend's URL (e.g. `https://your-api.onrender.com/api`).
4. Once deployed, go back to your backend's `CLIENT_ORIGIN` env var and set it to your
   new Vercel URL, then redeploy the backend so CORS allows it.

**Custom domain:** point it at the Vercel project; the API can stay on its `.onrender.com`
/ `.up.railway.app` subdomain — nothing about the site depends on the API having a pretty URL.

## 6. A few notes on choices made for you

- **Contact form storage vs. email:** messages are always saved to Postgres and readable
  in `/admin`. Forwarding a copy to your inbox by email is optional — set `RESEND_API_KEY`
  and `CONTACT_TO_EMAIL` in `server/.env` if you want that too ([resend.com](https://resend.com)
  has a free tier). If you skip it, just check `/admin` periodically.
- **Phone number:** your phone number from your résumé is stored in the database
  (editable in `/admin` → Profile) but isn't displayed anywhere on the public site, to
  keep it out of scrapers' reach. Add it to `Contact.jsx` yourself if you'd rather it be public.
- **Auth storage:** the admin token is kept in `localStorage` for simplicity. That's fine
  for a single-admin portfolio; if you ever want it hardened further, move to an httpOnly
  cookie issued by the server instead.
- **Résumé link:** downloadable from the Contact page, generated from the Word doc you
  uploaded. Replace `client/public/resume-md-zaid-hassan.pdf` whenever you update your résumé.

## 7. Editing content directly in code (optional)

You don't need to — the admin dashboard covers it — but if you'd rather edit content as
code, everything lives in `server/src/db/seed.js`. Change it and re-run `npm run db:seed`.
