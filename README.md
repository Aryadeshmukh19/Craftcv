# resumeAI

AI-powered ATS resume builder with GitHub profile import, LinkedIn JSON import, and optional GitHub Gist sync for cross-device persistence.

---

## Quick Start (Local)

```bash
# 1. Install dependencies
npm install

# 2. Run locally (opens at http://localhost:5173)
npm run dev
```

That's it. No backend, no API keys to configure in the project — the app calls the Anthropic API directly from your browser (the Claude.ai artifact environment handles auth).

---

## Deploy to GitHub Pages (Free URL)

### Step 1 — Push to GitHub
Create a new repo on GitHub, then:
```bash
git init
git add .
git commit -m "init"
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

### Step 2 — Update vite.config.js
Open `vite.config.js` and set your repo name:
```js
const BASE = process.env.GITHUB_PAGES ? '/YOUR_REPO_NAME/' : '/'
```

### Step 3 — Deploy
```bash
GITHUB_PAGES=true npm run deploy
```

This builds the app and pushes to the `gh-pages` branch automatically.

### Step 4 — Enable Pages in GitHub
- Go to your repo → Settings → Pages
- Source: **Deploy from a branch**
- Branch: **gh-pages** / root
- Save

Your app will be live at: `https://YOUR_USERNAME.github.io/YOUR_REPO_NAME/`

---

## GitHub Gist Sync Setup

To sync resumes across devices (works with GitHub Pages):

1. Go to https://github.com/settings/tokens/new
2. Set a note (e.g. "resumeAI gist sync")
3. Check only the **gist** scope
4. Click "Generate token" and copy it
5. In the app: Settings → Enable Gist sync → paste token → Test & Pull

Your resumes are saved to a **private** Gist in your account. No one else can see them.

---

## Features

- **GitHub import** — fetches repos via public API (no auth needed), you pick which projects to include
- **LinkedIn import** — paste your LinkedIn JSON export
- **Manual entry** — fill in details directly
- **Job targeting** — paste a job description for precise keyword matching
- **AI generation** — Claude creates 2 resume variants (Impact-Led & Skills-Led)
- **ATS scoring** — breakdown across keyword match, formatting, readability, relevance
- **Visual preview** — styled resume sheet
- **Plain text export** — copy-paste ready
- **Dual storage** — localStorage (always) + optional GitHub Gist sync

---

## Project Structure

```
resumeai/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx
    └── App.jsx        ← entire app in one file
```

---

## Tech Stack

- React 18 + Vite
- No CSS framework (custom design system in-file)
- GitHub REST API (public, unauthenticated for profile fetch)
- GitHub Gist API (authenticated with PAT for sync)
- Anthropic Claude API (via claude.ai artifact proxy)
- localStorage for offline-first persistence
