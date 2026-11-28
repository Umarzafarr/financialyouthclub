# Financial Youth Club — Website + Manager Portal

React (Vite) site with a built-in manager portal at `/admin`. All site content lives in a single file, **`public/content.json`**. The portal edits that file and publishes it straight to GitHub, and Vercel then redeploys automatically (about 1 minute). There is no database to run.

## Pages
| Route | What's on it |
|---|---|
| `/` (also `/about`) | Hero + motto, Who We Are, Mission, Core Aims, Social Impact & SDGs, stat boxes, Ecosystem, Founder, countries, partners, latest articles |
| `/programs` and `/programs/:slug` | Full Summer Program, Wintern and Essay Competition pages, plus Courses, Research and Consulting |
| `/team` | Founder (with quote), officers in the order from the document, advisors, and the 25-speaker Expert Network |
| `/impact` | Stats, outreach photo gallery, timeline |
| `/partners` | VorexCore (technology partner), 20 partners with filters, partner events |
| `/articles` and `/articles/:slug` | Four published articles with full credits |
| `/lectures` | Course lectures and speaker sessions (YouTube links are added from the portal) |
| `/admin` | Manager portal |

## Deploy on Vercel (one-time setup)
1. Push this folder to a GitHub repository.
2. In Vercel, choose **Add New → Project** and import the repo. The framework preset is Vite, and the defaults are fine.
3. Under **Project → Settings → Environment Variables**, add these:
   - `ADMIN_PASSWORD`: optional. The portal password is **admin** by default; set this to change it
   - `SESSION_SECRET`: optional, any long random string
   - `GITHUB_TOKEN`: a GitHub *fine-grained* token with **Contents: Read and write** on this repo only
   - `GITHUB_REPO`: e.g. `financialyouthclub/website`
   - `GITHUB_BRANCH`: `main`
4. Redeploy. Then open `https://your-site/admin` and sign in.

## Using the manager portal
- **Edit** any section from the sidebar: team, speakers, lectures, programs, articles, partners, gallery, timeline, countries and more.
- **Lists** let you add, reorder (↑ ↓), duplicate and delete items. Order in the portal is the order on the site.
- **Images**: click *Upload*. The image is resized and committed to `public/uploads/`. A new image appears on the live site after the redeploy finishes.
- **Lectures**: paste a YouTube video or playlist link. Adding a YouTube link to a speaker also lists their session on the Lectures page.
- **Preview** opens the site with your unpublished changes. **Publish** makes them live.
- Drafts autosave in your browser. **Export/Import** downloads or loads the whole `content.json` as a backup.

## Run locally
```bash
npm install
npm run dev          # site only; the portal's "Continue offline" mode can edit + export
npx vercel dev       # site + portal API (uses a .env file, see .env.example)
```


## Using the manager portal on your own computer

```
npm install
npm run dev
```

Open http://localhost:5173/admin and sign in with the password **admin**.
On your computer, **Publish** saves your changes straight into `public/content.json`, and uploaded photos go into `public/uploads/`.
To put those changes on the live website, push the project to GitHub; Vercel redeploys it automatically.
On the live website (Vercel), Publish commits to GitHub for you. That needs `GITHUB_TOKEN` and `GITHUB_REPO` set in Vercel.
