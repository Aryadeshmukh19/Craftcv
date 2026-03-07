# Craftcv
An 
AI-powered resume builder that pulls your GitHub projects and LinkedIn profile to generate ATS-optimized resumes tailored to any job description.

---

## Overview

Most resume builders make you start from scratch. Craftcv pulls what you've already built — your GitHub repos, your LinkedIn profile — and turns it into a polished, keyword-optimized resume in seconds. Paste a job description, and it tailors everything to that specific role, scores it against ATS criteria, and gives you two variants to choose from.

---

## Features

- **GitHub import** — enter your username or paste your profile URL, select which projects to include
- **LinkedIn import** — paste your LinkedIn JSON export, everything gets extracted automatically
- **Job description targeting** — paste any JD and the AI extracts keywords and rewrites your resume around them
- **Two resume variants** — one focused on impact and metrics, one on technical skills and depth
- **ATS score** — see exactly how your resume performs across keyword match, formatting, readability, and relevance
- **Visual preview** — formatted resume you can read before exporting
- **Plain text export** — copy-paste ready for any job application portal
- **Save resumes** — stored locally in your browser, with optional GitHub Gist sync across devices

---

## Stack

- React 18 + Vite
- Anthropic Claude API (AI generation)
- GitHub REST API (repo import)
- GitHub Gist API (optional cloud sync)
- localStorage (offline persistence)

---

## Running Locally

```bash
git clone https://github.com/YOUR_USERNAME/commitcv.git
cd commitcv
npm install
npm run dev
```

Opens at `http://localhost:5173`

---

## How to Use

**1. Import your data**

Go to the Import tab. Enter your GitHub username (or paste your full GitHub URL) and hit Fetch — it pulls all your public repos. Select the ones most relevant to the job you're applying for.

For LinkedIn, export your data first:
`LinkedIn → Settings & Privacy → Data Privacy → Get a copy of your data → Download`
Then paste the JSON into the LinkedIn tab.

**2. Set your target role**

Go to Job Target. Enter the title you're applying for. If you have the actual job description, paste it in — this is what makes the ATS score jump significantly.

**3. Generate**

Hit Generate. Claude analyzes the job description, matches your experience to the role, writes strong bullet points, and produces two resume variants with an ATS breakdown.

**4. Export**

Switch between the visual preview and plain text view. Copy the text and paste it directly into any job application. Or save it and come back later.

---

## Gist Sync (Optional)

If you want your saved resumes accessible from any device:

1. Create a GitHub token at `github.com/settings/tokens/new` — only needs the `gist` scope
2. In the app go to Settings → enable Gist sync → paste your token
3. All saves automatically sync to a private Gist in your account

---
