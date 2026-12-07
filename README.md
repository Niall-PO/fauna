# Fauna

Endless feed of real animal footage. A daily GitHub Action spends the YouTube API quota once, vets videos (no AI, kids', narrated, product or cooking videos) and publishes them as a static library. The app itself never calls the YouTube API, so any number of people can use it.

## Setup (about 10 minutes)

1. **Repo**: create a **public** GitHub repo (e.g. `fauna`) and upload everything in this folder, including the hidden `.github` folder.
2. **Pages**: repo **Settings → Pages → Source: GitHub Actions**.
3. **Server API key**: in Google Cloud → APIs & Services → Credentials → **Create API key**.
   - API restrictions: *YouTube Data API v3* only.
   - Application restrictions: **None** (it runs on GitHub's servers, so a website restriction would block it).
   - Add it to the repo: **Settings → Secrets and variables → Actions → New repository secret**, name `YT_KEY`.
4. **First build**: **Actions → library → Run workflow**. It takes ~10–20 min; then the app is live at `https://<user>.github.io/<repo>/`.
   The library grows every day at 1:17 AM Pacific, just after YouTube's quota resets.
5. **iPhone**: open the site in Safari → Share → **Add to Home Screen**. It runs full-screen like an app.

## Optional: shared AI flags + animal requests

1. Free project at supabase.com → SQL Editor → run `supabase_setup.sql`.
2. Put the Project URL and **anon public** key in `config.js`.

Then the **Flag AI** button bans a channel for everyone once 2 devices flag it (`banAt` in `config.js`), and animals people search for that aren't in the library yet get searched first in the next daily build.

## Files

| File | What it is |
|---|---|
| `index.html` | The app |
| `data.js` | Animals, biomes, groups, aliases (shared) |
| `filters.js` | Vetting rules used by the build |
| `config.js` | Supabase settings |
| `build/build.mjs` | Daily library build (Node 22, no dependencies) |
| `.github/workflows/library.yml` | Schedule + deploy to GitHub Pages |

Library data lives on the `data` branch, overwritten each run so the repo doesn't grow. Stored videos are re-checked every 20 days and dropped if removed, made private, or flagged.
