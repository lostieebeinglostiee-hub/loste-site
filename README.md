# Loste — a real, deployable version of the site

This is a full Next.js app: real accounts, real audio hosting, real database.
Unlike the earlier prototype, songs uploaded here play for *everyone*, not just
the uploader's own browser.

## What's included
- **Accounts** — artists sign up with a name + password, sessions via a signed cookie
- **Real audio hosting** — files upload to Vercel Blob storage, so playback works for any visitor
- **Postgres database** (via Prisma) — artists, songs, comments, playlists, likes
- **Editable artist profiles** — bio editing, gated to the profile's own owner
- **Playlists** — logged-in artists can create playlists and add songs to them
- **Comments** — open to any listener, no account needed
- **Same visual language** as the earlier prototype (amber/ink theme, karaoke-style lyrics), rebuilt with Tailwind

## Setup (10–15 minutes)

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Get a free Postgres database.** The easiest options:
   - [neon.tech](https://neon.tech) — free tier, instant setup
   - [supabase.com](https://supabase.com) — also free, includes a dashboard

   Copy the connection string it gives you.

3. **Get audio storage.** Deploy this to [Vercel](https://vercel.com) (free tier
   works), then in your Vercel project go to **Storage → Create → Blob** and
   copy the `BLOB_READ_WRITE_TOKEN` it generates.

4. **Set your environment variables.** Copy `.env.example` to `.env` and fill in:
   ```
   DATABASE_URL=...       # from step 2
   BLOB_READ_WRITE_TOKEN=... # from step 3
   SESSION_SECRET=...     # any long random string — `openssl rand -hex 32` works
   ```

5. **Push the database schema:**
   ```bash
   npm run db:push
   ```

6. **Run it locally:**
   ```bash
   npm run dev
   ```
   Visit `http://localhost:3000`.

7. **Deploy for real:** push this to a GitHub repo, import it into
   [Vercel](https://vercel.com/new), add the same three environment variables
   in the Vercel project settings, and deploy. Once it's live you can point
   your own domain at it from the Vercel dashboard.

## Notes & honest limits
- File uploads are capped at 30MB in `src/app/api/upload/route.ts` to stay
  within Vercel Blob's free tier — raise `MAX_SIZE` there once you're on a
  paid plan or a different storage provider.
- Likes are tracked per-browser via `localStorage`, not per-account — good
  enough for a small site, but someone could clear their browser data and
  re-like. Worth revisiting if the site grows.
- There's no password reset flow yet — if you forget your password, you'd
  currently need to reset it directly in the database.
- I wrote and structured all of this code carefully, but couldn't run
  `npm install` or a live build in the environment I built it in (no internet
  access there) — so do a normal shakedown (`npm run dev`, click through every
  page) before treating it as production-ready.
