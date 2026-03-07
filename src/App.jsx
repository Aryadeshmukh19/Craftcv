import { useState, useEffect, useCallback } from "react";

/* ─────────────────────────────────────────────
   GLOBAL STYLES
───────────────────────────────────────────── */
const G = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Geist+Mono:wght@300;400;500&family=Geist:wght@300;400;500;600&display=swap');

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    :root {
      --bg:       #111113;
      --s1:       #17171a;
      --s2:       #1e1e22;
      --s3:       #26262c;
      --border:   rgba(255,255,255,0.07);
      --border2:  rgba(255,255,255,0.12);
      --text:     #e2e2e8;
      --sub:      #888892;
      --faint:    #444450;
      --em:       #c8c3ff;
      --em-bg:    rgba(200,195,255,0.06);
      --green:    #6ee7b7;
      --green-bg: rgba(110,231,183,0.07);
      --red:      #f87171;
      --amber:    #fbbf24;
      --r:        10px;
      --r-sm:     6px;
      --tr:       all 0.18s ease;
    }

    html, body, #root { height: 100%; }
    body {
      background: var(--bg);
      color: var(--text);
      font-family: 'Geist', sans-serif;
      font-size: 14px;
      line-height: 1.6;
      -webkit-font-smoothing: antialiased;
    }

    ::-webkit-scrollbar { width: 4px; height: 4px; }
    ::-webkit-scrollbar-track { background: transparent; }
    ::-webkit-scrollbar-thumb { background: var(--s3); border-radius: 4px; }

    /* ── Layout ── */
    .shell {
      display: grid;
      grid-template-columns: 220px 1fr;
      grid-template-rows: 52px 1fr;
      height: 100vh;
      overflow: hidden;
    }

    /* ── Topbar ── */
    .topbar {
      grid-column: 1/-1;
      display: flex; align-items: center; justify-content: space-between;
      padding: 0 20px;
      border-bottom: 1px solid var(--border);
      background: var(--s1);
    }
    .wordmark {
      font-family: 'Instrument Serif', serif;
      font-size: 1.15rem;
      color: var(--text);
      letter-spacing: -0.3px;
    }
    .wordmark em { font-style: italic; color: var(--em); }
    .topbar-right { display: flex; align-items: center; gap: 10px; }
    .pill {
      display: inline-flex; align-items: center; gap: 5px;
      font-family: 'Geist Mono', monospace;
      font-size: 0.65rem; letter-spacing: 0.3px;
      padding: 3px 9px; border-radius: 20px;
      border: 1px solid var(--border2);
      color: var(--sub);
    }
    .pill.on { color: var(--green); border-color: rgba(110,231,183,0.25); background: var(--green-bg); }
    .pill.em { color: var(--em); border-color: rgba(200,195,255,0.2); background: var(--em-bg); }
    .dot-live { width: 5px; height: 5px; border-radius: 50%; background: var(--green); animation: blink 2s ease infinite; }
    @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0.3} }

    /* ── Sidebar ── */
    .sidebar {
      background: var(--s1);
      border-right: 1px solid var(--border);
      padding: 16px 0;
      display: flex; flex-direction: column;
      overflow-y: auto;
    }
    .nav-group { padding: 16px 16px 4px; font-family: 'Geist Mono', monospace; font-size: 0.6rem; color: var(--faint); letter-spacing: 1px; text-transform: uppercase; }
    .nav-item {
      display: flex; align-items: center; gap: 9px;
      padding: 8px 16px;
      font-size: 0.82rem; font-weight: 400;
      color: var(--sub); cursor: pointer;
      border-left: 2px solid transparent;
      transition: var(--tr);
      position: relative;
    }
    .nav-item:hover { color: var(--text); background: var(--em-bg); }
    .nav-item.active { color: var(--text); border-left-color: var(--em); background: var(--em-bg); }
    .nav-icon { font-size: 0.85rem; width: 18px; text-align: center; opacity: 0.7; }
    .nav-badge { margin-left: auto; font-family: 'Geist Mono', monospace; font-size: 0.58rem; background: var(--s3); color: var(--sub); padding: 1px 6px; border-radius: 10px; }
    .nav-badge.live { background: var(--em-bg); color: var(--em); }
    .nav-divider { height: 1px; background: var(--border); margin: 8px 16px; }

    /* ── Main ── */
    .main { overflow-y: auto; padding: 32px 36px; display: flex; flex-direction: column; gap: 20px; }

    /* ── Page header ── */
    .page-head { margin-bottom: 4px; }
    .page-title { font-family: 'Instrument Serif', serif; font-size: 1.6rem; font-weight: 400; letter-spacing: -0.5px; color: var(--text); }
    .page-sub { font-size: 0.78rem; color: var(--sub); margin-top: 2px; }

    /* ── Cards ── */
    .card { background: var(--s1); border: 1px solid var(--border); border-radius: var(--r); padding: 20px; }
    .card + .card { margin-top: 0; }
    .card-head { display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px; }
    .card-title { font-size: 0.78rem; font-weight: 500; color: var(--sub); text-transform: uppercase; letter-spacing: 0.8px; font-family: 'Geist Mono', monospace; }
    .card-action { font-size: 0.72rem; color: var(--em); cursor: pointer; }
    .card-action:hover { opacity: 0.7; }

    /* ── Form elements ── */
    .field { display: flex; flex-direction: column; gap: 5px; }
    .label { font-size: 0.72rem; color: var(--sub); font-weight: 500; }
    .input, .textarea, .select {
      background: var(--s2);
      border: 1px solid var(--border);
      color: var(--text);
      border-radius: var(--r-sm);
      padding: 9px 12px;
      font-family: 'Geist', sans-serif;
      font-size: 0.82rem;
      outline: none;
      width: 100%;
      transition: border-color 0.15s;
    }
    .input:focus, .textarea:focus { border-color: rgba(200,195,255,0.3); }
    .input::placeholder, .textarea::placeholder { color: var(--faint); }
    .textarea { resize: vertical; min-height: 90px; line-height: 1.6; }
    .g2 { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
    .g3 { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 12px; }
    .row { display: flex; gap: 10px; align-items: flex-start; }

    /* ── Buttons ── */
    .btn {
      display: inline-flex; align-items: center; gap: 6px;
      padding: 8px 16px; border-radius: var(--r-sm);
      font-size: 0.8rem; font-weight: 500;
      cursor: pointer; border: none;
      font-family: 'Geist', sans-serif;
      transition: var(--tr); white-space: nowrap;
    }
    .btn-em { background: var(--em); color: #111; }
    .btn-em:hover:not(:disabled) { background: #d8d3ff; }
    .btn-ghost { background: transparent; color: var(--sub); border: 1px solid var(--border2); }
    .btn-ghost:hover:not(:disabled) { color: var(--text); border-color: var(--border2); background: var(--s2); }
    .btn-green { background: var(--green); color: #0a2e1e; }
    .btn-green:hover:not(:disabled) { background: #86efcd; }
    .btn-red { background: transparent; color: var(--red); border: 1px solid rgba(248,113,113,0.2); }
    .btn-red:hover { background: rgba(248,113,113,0.08); }
    .btn-sm { padding: 5px 11px; font-size: 0.72rem; }
    .btn-xs { padding: 3px 8px; font-size: 0.65rem; }
    .btn:disabled { opacity: 0.38; cursor: not-allowed; }

    /* ── Tabs ── */
    .tabs { display: flex; gap: 2px; border-bottom: 1px solid var(--border); margin-bottom: 20px; }
    .tab { padding: 8px 14px; font-size: 0.78rem; color: var(--sub); cursor: pointer; border-bottom: 2px solid transparent; margin-bottom: -1px; transition: var(--tr); }
    .tab:hover { color: var(--text); }
    .tab.active { color: var(--em); border-bottom-color: var(--em); }
    .subtabs { display: flex; gap: 2px; background: var(--s2); border-radius: var(--r-sm); padding: 3px; border: 1px solid var(--border); }
    .subtab { flex:1; padding: 6px 10px; text-align:center; font-size: 0.75rem; color: var(--sub); cursor: pointer; border-radius: 4px; transition: var(--tr); }
    .subtab.active { background: var(--s3); color: var(--text); }

    /* ── Alerts ── */
    .alert { border-radius: var(--r-sm); padding: 10px 14px; font-size: 0.78rem; display: flex; gap: 8px; align-items: flex-start; }
    .alert-em  { background: var(--em-bg); border: 1px solid rgba(200,195,255,0.15); color: var(--em); }
    .alert-ok  { background: var(--green-bg); border: 1px solid rgba(110,231,183,0.2); color: var(--green); }
    .alert-warn{ background: rgba(251,191,36,0.07); border: 1px solid rgba(251,191,36,0.2); color: var(--amber); }

    /* ── Repos ── */
    .repo-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px,1fr)); gap: 8px; }
    .repo-card {
      background: var(--s2); border: 1px solid var(--border);
      border-radius: var(--r-sm); padding: 12px; cursor: pointer;
      transition: var(--tr); position: relative;
    }
    .repo-card:hover { border-color: var(--border2); }
    .repo-card.sel { border-color: rgba(110,231,183,0.4); background: var(--green-bg); }
    .repo-name { font-size: 0.78rem; font-weight: 500; color: var(--text); margin-bottom: 3px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .repo-desc { font-size: 0.68rem; color: var(--sub); line-height: 1.4; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
    .repo-foot { display: flex; gap: 6px; margin-top: 8px; }
    .chip { font-family: 'Geist Mono', monospace; font-size: 0.6rem; padding: 1px 6px; border-radius: 4px; background: var(--s3); color: var(--faint); }
    .check-mark { position: absolute; top: 8px; right: 8px; width: 14px; height: 14px; border-radius: 50%; background: var(--green); display: flex; align-items: center; justify-content: center; font-size: 0.5rem; color: #0a2e1e; font-weight: 700; }

    /* ── ATS Score ── */
    .score-block { display: flex; gap: 24px; align-items: flex-start; }
    .ring-wrap { position: relative; width: 80px; height: 80px; flex-shrink: 0; }
    .ring-wrap svg { transform: rotate(-90deg); }
    .ring-label { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; }
    .ring-num { font-family: 'Instrument Serif', serif; font-size: 1.5rem; }
    .ring-sub { font-family: 'Geist Mono', monospace; font-size: 0.5rem; color: var(--faint); margin-top: -2px; }
    .bars { flex: 1; display: flex; flex-direction: column; gap: 9px; }
    .bar-row { display: flex; align-items: center; gap: 10px; }
    .bar-label { font-family: 'Geist Mono', monospace; font-size: 0.62rem; color: var(--sub); width: 100px; }
    .bar-track { flex: 1; height: 3px; background: var(--s3); border-radius: 2px; }
    .bar-fill { height: 100%; border-radius: 2px; transition: width 0.9s cubic-bezier(0.34,1.56,0.64,1); }
    .bar-val { font-family: 'Geist Mono', monospace; font-size: 0.62rem; color: var(--sub); width: 24px; text-align: right; }
    .suggestions { flex: 1; }
    .sug-title { font-family: 'Geist Mono', monospace; font-size: 0.6rem; color: var(--faint); margin-bottom: 8px; letter-spacing: 0.5px; text-transform: uppercase; }
    .sug-item { font-size: 0.75rem; color: var(--sub); padding: 5px 0; border-bottom: 1px solid var(--border); line-height: 1.5; }
    .sug-item:last-child { border: none; }
    .sug-item::before { content: "→ "; color: var(--em); }

    /* ── Keywords ── */
    .kw-row { display: flex; flex-wrap: wrap; gap: 5px; margin-top: 8px; }
    .kw { font-family: 'Geist Mono', monospace; font-size: 0.62rem; padding: 2px 8px; border-radius: 3px; }
    .kw-miss { background: rgba(248,113,113,0.08); color: var(--red); border: 1px solid rgba(248,113,113,0.2); }
    .kw-quick { background: var(--s2); color: var(--sub); border: 1px solid var(--border); cursor: pointer; transition: var(--tr); }
    .kw-quick:hover { border-color: var(--em); color: var(--em); }

    /* ── Variants ── */
    .var-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
    .var-card { background: var(--s2); border: 1px solid var(--border); border-radius: var(--r-sm); padding: 14px; cursor: pointer; transition: var(--tr); }
    .var-card:hover { border-color: var(--border2); }
    .var-card.sel { border-color: rgba(200,195,255,0.35); background: var(--em-bg); }
    .var-name { font-size: 0.85rem; font-weight: 500; color: var(--text); }
    .var-desc { font-size: 0.7rem; color: var(--sub); margin-top: 3px; font-family: 'Geist Mono', monospace; }

    /* ── Resume Print Preview ── */
    .resume-sheet {
      background: #fafafa; color: #1a1a1a;
      border-radius: 8px;
      padding: 52px 56px;
      max-width: 760px; margin: 0 auto;
      font-family: 'Georgia', 'Times New Roman', serif;
      font-size: 13px; line-height: 1.55;
      box-shadow: 0 4px 40px rgba(0,0,0,0.5);
    }
    .rs-name { font-size: 1.7rem; font-weight: 700; color: #0d0d1a; letter-spacing: -0.5px; }
    .rs-role { font-size: 0.88rem; color: #555; margin-top: 2px; }
    .rs-contact { font-size: 0.72rem; color: #777; margin-top: 6px; font-family: 'Courier New', monospace; }
    .rs-divider { height: 1px; background: #e0e0e0; margin: 14px 0; }
    .rs-sec { font-size: 0.65rem; font-weight: 700; text-transform: uppercase; letter-spacing: 2px; color: #888; margin: 18px 0 8px; font-family: 'Georgia', serif; }
    .rs-summary { font-size: 0.82rem; color: #333; line-height: 1.65; }
    .rs-job-head { display: flex; justify-content: space-between; align-items: baseline; }
    .rs-job-title { font-weight: 700; font-size: 0.85rem; color: #111; }
    .rs-job-co { font-size: 0.78rem; color: #555; margin-top: 1px; }
    .rs-job-date { font-size: 0.7rem; color: #999; font-family: 'Courier New', monospace; }
    .rs-ul { padding-left: 16px; margin-top: 6px; }
    .rs-ul li { font-size: 0.78rem; color: #333; margin-bottom: 3px; }
    .rs-proj-name { font-weight: 700; font-size: 0.82rem; }
    .rs-proj-tech { font-family: 'Courier New', monospace; font-size: 0.68rem; color: #888; margin-left: 6px; }
    .rs-proj-desc { font-size: 0.78rem; color: #444; margin-top: 2px; }
    .rs-skills { display: flex; flex-wrap: wrap; gap: 5px; }
    .rs-skill { font-size: 0.68rem; font-family: 'Courier New', monospace; background: #f0eeff; color: #5548cc; padding: 2px 7px; border-radius: 3px; }
    .rs-edu { font-size: 0.8rem; }
    .rs-edu strong { color: #111; }

    /* ── Saved ── */
    .saved-list { display: flex; flex-direction: column; gap: 8px; }
    .saved-row {
      background: var(--s1); border: 1px solid var(--border);
      border-radius: var(--r-sm); padding: 14px 16px;
      display: flex; align-items: center; gap: 14px;
      transition: var(--tr);
    }
    .saved-row:hover { border-color: var(--border2); }
    .saved-icon { width: 36px; height: 36px; border-radius: 8px; background: var(--s2); display: flex; align-items: center; justify-content: center; font-size: 0.9rem; flex-shrink: 0; }
    .saved-info { flex: 1; min-width: 0; }
    .saved-role { font-size: 0.85rem; font-weight: 500; }
    .saved-meta { font-size: 0.68rem; color: var(--sub); font-family: 'Geist Mono', monospace; margin-top: 2px; }
    .saved-score { font-family: 'Instrument Serif', serif; font-size: 1.3rem; flex-shrink: 0; }
    .saved-actions { display: flex; gap: 6px; }

    /* ── Settings ── */
    .settings-group { display: flex; flex-direction: column; gap: 14px; }
    .settings-row { display: flex; align-items: flex-start; justify-content: space-between; gap: 20px; padding: 14px 0; border-bottom: 1px solid var(--border); }
    .settings-row:last-child { border: none; }
    .settings-label { font-size: 0.82rem; font-weight: 500; }
    .settings-desc { font-size: 0.72rem; color: var(--sub); margin-top: 2px; }
    .toggle { width: 36px; height: 20px; border-radius: 10px; background: var(--s3); border: 1px solid var(--border2); cursor: pointer; position: relative; transition: background 0.2s; flex-shrink: 0; }
    .toggle.on { background: var(--em); border-color: var(--em); }
    .toggle::after { content: ''; position: absolute; top: 2px; left: 2px; width: 14px; height: 14px; border-radius: 50%; background: white; transition: left 0.2s; }
    .toggle.on::after { left: 18px; }
    .sync-status { font-family: 'Geist Mono', monospace; font-size: 0.65rem; display: flex; align-items: center; gap: 5px; }

    /* ── Loading ── */
    .spin { width: 16px; height: 16px; border: 1.5px solid rgba(200,195,255,0.2); border-top-color: var(--em); border-radius: 50%; animation: spin 0.6s linear infinite; flex-shrink: 0; }
    @keyframes spin { to { transform: rotate(360deg); } }
    .loading-frame { display: flex; flex-direction: column; align-items: center; gap: 14px; padding: 56px; }
    .loading-msg { font-family: 'Geist Mono', monospace; font-size: 0.72rem; color: var(--sub); }
    .big-spin { width: 32px; height: 32px; border-width: 2px; }

    /* ── Misc ── */
    .empty-state { text-align: center; padding: 56px 20px; }
    .empty-icon { font-size: 2.2rem; margin-bottom: 12px; opacity: 0.4; }
    .empty-title { font-family: 'Instrument Serif', serif; font-size: 1.1rem; color: var(--sub); }
    .empty-sub { font-size: 0.75rem; color: var(--faint); margin-top: 6px; }
    .stack { display: flex; flex-direction: column; gap: 12px; }
    .inline-badge { display: inline-flex; align-items: center; gap: 4px; font-family: 'Geist Mono', monospace; font-size: 0.6rem; padding: 1px 6px; border-radius: 3px; vertical-align: middle; }
    .ib-ok { background: var(--green-bg); color: var(--green); }
    .ib-em { background: var(--em-bg); color: var(--em); }
    .code { font-family: 'Geist Mono', monospace; font-size: 0.72rem; background: var(--s2); border: 1px solid var(--border); border-radius: 4px; padding: 2px 6px; color: var(--sub); }
    .pre { font-family: 'Geist Mono', monospace; font-size: 0.72rem; background: var(--s2); border: 1px solid var(--border); border-radius: var(--r-sm); padding: 16px; white-space: pre-wrap; line-height: 1.7; color: var(--text); max-height: 600px; overflow-y: auto; }
    .readiness-row { display: flex; align-items: center; gap: 12px; padding: 8px 0; border-bottom: 1px solid var(--border); }
    .readiness-row:last-child { border: none; }
    .r-check { width: 22px; height: 22px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 0.65rem; flex-shrink: 0; }
    .r-check.ok { background: var(--green-bg); color: var(--green); border: 1px solid rgba(110,231,183,0.25); }
    .r-check.no { background: var(--s2); color: var(--faint); border: 1px solid var(--border); }
    .r-label { font-size: 0.82rem; }
    .r-sub { font-size: 0.68rem; color: var(--green); font-family: 'Geist Mono', monospace; }

    @media (max-width: 700px) {
      .shell { grid-template-columns: 1fr; }
      .sidebar { display: none; }
      .main { padding: 20px; }
    }
  `}</style>
);

/* ─────────────────────────────────────────────
   STORAGE LAYER
───────────────────────────────────────────── */
const LS_KEY = "resumeai_v2";
const loadLocal = () => { try { return JSON.parse(localStorage.getItem(LS_KEY) || "[]"); } catch { return []; } };
const saveLocal = (data) => localStorage.setItem(LS_KEY, JSON.stringify(data));

const GIST_FILENAME = "resumeai_data.json";
async function gistRead(token) {
  const r = await fetch("https://api.github.com/gists", { headers: { Authorization: `Bearer ${token}`, Accept: "application/vnd.github+json" } });
  const gists = await r.json();
  const found = gists.find(g => g.files?.[GIST_FILENAME]);
  if (!found) return [];
  const detail = await fetch(found.url, { headers: { Authorization: `Bearer ${token}` } });
  const d = await detail.json();
  const raw = d.files?.[GIST_FILENAME]?.content || "[]";
  return JSON.parse(raw);
}
async function gistWrite(token, data) {
  const r = await fetch("https://api.github.com/gists", { headers: { Authorization: `Bearer ${token}`, Accept: "application/vnd.github+json" } });
  const gists = await r.json();
  const found = gists.find(g => g.files?.[GIST_FILENAME]);
  const body = { description: "ResumeAI saved resumes", public: false, files: { [GIST_FILENAME]: { content: JSON.stringify(data, null, 2) } } };
  if (found) {
    await fetch(found.url, { method: "PATCH", headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" }, body: JSON.stringify(body) });
  } else {
    await fetch("https://api.github.com/gists", { method: "POST", headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" }, body: JSON.stringify(body) });
  }
}

/* ─────────────────────────────────────────────
   GITHUB FETCH
───────────────────────────────────────────── */
async function fetchGH(username) {
  const [u, r] = await Promise.all([
    fetch(`https://api.github.com/users/${username}`),
    fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=30`)
  ]);
  if (!u.ok) throw new Error("User not found");
  return { user: await u.json(), repos: await r.json() };
}

/* ─────────────────────────────────────────────
   CLAUDE API
───────────────────────────────────────────── */
async function claude(prompt, system = "You are an expert ATS resume writer. Reply with valid JSON only — no markdown fences.") {
  const r = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ model: "claude-sonnet-4-20250514", max_tokens: 4000, system, messages: [{ role: "user", content: prompt }] })
  });
  const d = await r.json();
  return d.content?.map(b => b.text || "").join("") || "";
}

/* ─────────────────────────────────────────────
   SUB-COMPONENTS
───────────────────────────────────────────── */
function ATSRing({ score }) {
  const r = 34, c = 2 * Math.PI * r;
  const col = score >= 80 ? "#6ee7b7" : score >= 60 ? "#fbbf24" : "#f87171";
  return (
    <div className="ring-wrap">
      <svg width="80" height="80" viewBox="0 0 80 80">
        <circle cx="40" cy="40" r={r} fill="none" stroke="#26262c" strokeWidth="5" />
        <circle cx="40" cy="40" r={r} fill="none" stroke={col} strokeWidth="5"
          strokeDasharray={c} strokeDashoffset={c - (score / 100) * c} strokeLinecap="round" style={{ transition: "stroke-dashoffset 1s ease" }} />
      </svg>
      <div className="ring-label">
        <span className="ring-num" style={{ color: col }}>{score}</span>
        <span className="ring-sub">/ 100</span>
      </div>
    </div>
  );
}

function ResumeSheet({ resume }) {
  if (!resume) return null;
  const ct = resume.contact || {};
  const contacts = [ct.email, ct.phone, ct.location, ct.github, ct.linkedin].filter(Boolean).join("  ·  ");
  return (
    <div className="resume-sheet">
      <div className="rs-name">{resume.name}</div>
      <div className="rs-role">{resume.title}</div>
      <div className="rs-contact">{contacts}</div>
      <div className="rs-divider" />
      {resume.summary && <>
        <div className="rs-sec">Summary</div>
        <p className="rs-summary">{resume.summary}</p>
      </>}
      {resume.experience?.length > 0 && <>
        <div className="rs-sec">Experience</div>
        {resume.experience.map((e, i) => (
          <div key={i} style={{ marginBottom: 14 }}>
            <div className="rs-job-head">
              <span className="rs-job-title">{e.title}</span>
              <span className="rs-job-date">{e.date}</span>
            </div>
            <div className="rs-job-co">{e.company}</div>
            <ul className="rs-ul">{(e.bullets || []).map((b, j) => <li key={j}>{b}</li>)}</ul>
          </div>
        ))}
      </>}
      {resume.projects?.length > 0 && <>
        <div className="rs-sec">Projects</div>
        {resume.projects.map((p, i) => (
          <div key={i} style={{ marginBottom: 10 }}>
            <span className="rs-proj-name">{p.name}</span>
            <span className="rs-proj-tech">{p.tech}</span>
            <div className="rs-proj-desc">{p.description}</div>
          </div>
        ))}
      </>}
      {(resume.skills?.technical?.length > 0 || resume.skills?.soft?.length > 0) && <>
        <div className="rs-sec">Skills</div>
        <div className="rs-skills">
          {[...(resume.skills.technical || []), ...(resume.skills.soft || [])].map((s, i) => <span key={i} className="rs-skill">{s}</span>)}
        </div>
      </>}
      {resume.education?.length > 0 && <>
        <div className="rs-sec">Education</div>
        {resume.education.map((e, i) => (
          <div key={i} className="rs-edu"><strong>{e.degree}</strong> — {e.school} <span style={{ color: "#999" }}>({e.year})</span></div>
        ))}
      </>}
    </div>
  );
}

/* ─────────────────────────────────────────────
   MAIN APP
───────────────────────────────────────────── */
export default function App() {
  const [page, setPage] = useState("import");
  const [importTab, setImportTab] = useState("github");
  const [outputTab, setOutputTab] = useState("preview");

  // GitHub
  const [ghUser, setGhUser] = useState("");
  const [ghData, setGhData] = useState(null);
  const [ghLoading, setGhLoading] = useState(false);
  const [selRepos, setSelRepos] = useState([]);

  // LinkedIn
  const [liRaw, setLiRaw] = useState("");
  const [liData, setLiData] = useState(null);

  // Manual
  const [manual, setManual] = useState({ name:"", email:"", phone:"", location:"", title:"", summary:"", skills:"" });

  // Target
  const [jobRole, setJobRole] = useState("");
  const [jobDesc, setJobDesc] = useState("");

  // Generation
  const [genStep, setGenStep] = useState("");
  const [generating, setGenerating] = useState(false);
  const [result, setResult] = useState(null);
  const [activeVar, setActiveVar] = useState(0);

  // Storage
  const [saved, setSaved] = useState(loadLocal);
  const [gistToken, setGistToken] = useState(() => localStorage.getItem("resumeai_gist_token") || "");
  const [gistSync, setGistSync] = useState(() => localStorage.getItem("resumeai_gist_sync") === "true");
  const [gistStatus, setGistStatus] = useState("");
  const [syncing, setSyncing] = useState(false);

  const [copied, setCopied] = useState(false);

  // Persist token preference
  useEffect(() => { localStorage.setItem("resumeai_gist_token", gistToken); }, [gistToken]);
  useEffect(() => { localStorage.setItem("resumeai_gist_sync", gistSync); }, [gistSync]);

  const toggleRepo = (repo) => setSelRepos(p => p.find(r => r.id === repo.id) ? p.filter(r => r.id !== repo.id) : [...p, repo]);

  const parseLI = () => {
    try { setLiData(JSON.parse(liRaw)); } catch { setLiData({ raw: liRaw }); }
  };

  // ── Save ──
  const persist = useCallback(async (list) => {
    setSaved(list);
    saveLocal(list);
    if (gistSync && gistToken) {
      setSyncing(true);
      try { await gistWrite(gistToken, list); setGistStatus("synced"); } catch { setGistStatus("error"); }
      setSyncing(false);
    }
  }, [gistSync, gistToken]);

  // ── Pull from Gist ──
  const pullGist = async () => {
    if (!gistToken) return;
    setSyncing(true); setGistStatus("pulling");
    try {
      const remote = await gistRead(gistToken);
      setSaved(remote); saveLocal(remote);
      setGistStatus("pulled");
    } catch { setGistStatus("error"); }
    setSyncing(false);
  };

  // ── Generate ──
  const generate = async () => {
    if (!jobRole.trim()) { alert("Set a target job role first."); return; }
    setGenerating(true); setResult(null);

    const ghCtx = ghData ? `GitHub: ${ghData.user.name || ghUser} | ${ghData.user.bio || ""}\nRepos: ${selRepos.map(r=>`${r.name}(${r.language||"?"}, ⭐${r.stargazers_count}): ${r.description||""}`).join("; ")}` : "";
    const liCtx = liData ? `LinkedIn: ${JSON.stringify(liData).slice(0,1500)}` : "";
    const mCtx = `Name:${manual.name} Email:${manual.email} Phone:${manual.phone} Location:${manual.location} Title:${manual.title} Summary:${manual.summary} Skills:${manual.skills}`;

    const steps = ["Parsing job requirements…","Extracting ATS keywords…","Crafting resume variants…","Running ATS simulation…"];
    for (const s of steps) { setGenStep(s); await new Promise(r => setTimeout(r, 500)); }

    try {
      const raw = await claude(`
Create 2 ATS-optimized resume variants targeting: "${jobRole}"
${jobDesc ? `Job description:\n${jobDesc}\n` : ""}
Candidate data: ${mCtx}
${ghCtx}
${liCtx}

Respond ONLY with a JSON object (no markdown):
{
  "atsScore": <60-97>,
  "atsBreakdown": { "keywordMatch":<0-100>, "formatting":<0-100>, "readability":<0-100>, "relevance":<0-100> },
  "missingKeywords": ["kw1","kw2","kw3"],
  "suggestions": ["tip1","tip2","tip3"],
  "variants": [
    {
      "label": "Impact-Led",
      "focus": "Quantified results & STAR bullets",
      "resume": {
        "name":"...","title":"...","contact":{"email":"...","phone":"...","location":"...","github":"...","linkedin":"..."},
        "summary":"...",
        "experience":[{"title":"...","company":"...","date":"...","bullets":["...","...","..."]}],
        "projects":[{"name":"...","tech":"...","description":"..."}],
        "skills":{"technical":["..."],"soft":["..."]},
        "education":[{"degree":"...","school":"...","year":"..."}]
      }
    },
    {
      "label": "Skills-Led",
      "focus": "Technical breadth & domain expertise",
      "resume": { ...same shape... }
    }
  ]
}
Use real candidate data. Infer experience from GitHub when no work history exists.`);

      const clean = raw.replace(/```json|```/g, "").trim();
      setResult(JSON.parse(clean));
      setPage("output");
    } catch (e) { alert("Generation failed: " + e.message); }
    setGenStep(""); setGenerating(false);
  };

  // ── Save resume ──
  const saveResume = async () => {
    if (!result) return;
    const entry = { id: Date.now(), role: jobRole, score: result.atsScore, variant: result.variants[activeVar].label, date: new Date().toLocaleDateString(), data: result, activeVar };
    await persist([entry, ...saved]);
  };

  // ── Copy text ──
  const copyText = () => {
    if (!result) return;
    const v = result.variants[activeVar].resume;
    const t = [v.name, v.title, [v.contact?.email,v.contact?.phone,v.contact?.location].filter(Boolean).join(" | "),"",
      "SUMMARY",v.summary,"","EXPERIENCE",
      ...(v.experience||[]).flatMap(e=>[`${e.title} | ${e.company} | ${e.date}`, ...(e.bullets||[]).map(b=>`• ${b}`)]),
      "","PROJECTS",...(v.projects||[]).map(p=>`${p.name} (${p.tech}): ${p.description}`),
      "","SKILLS",`Technical: ${(v.skills?.technical||[]).join(", ")}`,
      "","EDUCATION",...(v.education||[]).map(e=>`${e.degree} — ${e.school} (${e.year})`)
    ].join("\n");
    navigator.clipboard.writeText(t);
    setCopied(true); setTimeout(() => setCopied(false), 2000);
  };

  const scoreColor = (s) => s >= 80 ? "var(--green)" : s >= 60 ? "var(--amber)" : "var(--red)";

  /* ── NAV ── */
  const NAV = [
    { group: "Import", items: [["import","↓","Import Data"], ["manual","✎","Manual Entry"]] },
    { group: "Build",  items: [["target","◎","Job Target"], ["generate","⚡","Generate"]] },
    { group: "Results",items: [["output","▤","Output"], ["saved","◈","Saved", saved.length]] },
    { group: "Setup",  items: [["settings","⚙","Settings"]] }
  ];

  return (
    <>
      <G />
      <div className="shell">
        {/* Topbar */}
        <header className="topbar">
          <div className="wordmark">resume<em>AI</em></div>
          <div className="topbar-right">
            {ghData && <span className="pill on"><span className="dot-live" />GitHub</span>}
            {liData && <span className="pill on"><span className="dot-live" />LinkedIn</span>}
            {gistSync && <span className="pill em">⇅ Gist sync</span>}
          </div>
        </header>

        {/* Sidebar */}
        <nav className="sidebar">
          {NAV.map(({ group, items }) => (
            <div key={group}>
              <div className="nav-group">{group}</div>
              {items.map(([id, icon, label, count]) => (
                <div key={id} className={`nav-item ${page === id ? "active" : ""}`} onClick={() => setPage(id)}>
                  <span className="nav-icon">{icon}</span>
                  {label}
                  {count > 0 && <span className={`nav-badge ${page===id?"live":""}`}>{count}</span>}
                </div>
              ))}
              <div className="nav-divider" />
            </div>
          ))}
        </nav>

        {/* Main */}
        <main className="main">

          {/* ── IMPORT ── */}
          {page === "import" && (
            <>
              <div className="page-head">
                <div className="page-title">Import Data</div>
                <div className="page-sub">Connect your profiles to auto-populate resume content</div>
              </div>
              <div className="subtabs" style={{ alignSelf: "flex-start", minWidth: 260 }}>
                {[["github","⚡ GitHub"],["linkedin","🔗 LinkedIn"]].map(([t,l]) => (
                  <div key={t} className={`subtab ${importTab===t?"active":""}`} onClick={() => setImportTab(t)}>{l}</div>
                ))}
              </div>

              {importTab === "github" && (
                <div className="card">
                  <div className="card-head"><span className="card-title">GitHub Profile</span></div>
                  <div className="row">
                    <input className="input" style={{ flex: 1 }} placeholder="Username" value={ghUser} onChange={e => setGhUser(e.target.value)} onKeyDown={e => e.key === "Enter" && !ghLoading && handleGHFetch()} />
                    <button className="btn btn-em" disabled={ghLoading || !ghUser.trim()} onClick={async () => {
                      setGhLoading(true);
                      try { setGhData(await fetchGH(ghUser.trim())); setSelRepos([]); } catch { alert("User not found"); }
                      setGhLoading(false);
                    }}>
                      {ghLoading ? <><span className="spin" />Fetching</> : "Fetch"}
                    </button>
                  </div>
                  {ghData && (
                    <div className="stack" style={{ marginTop: 16 }}>
                      <div className="alert alert-ok">
                        ✓ Loaded <strong>{ghData.repos.filter(r=>!r.fork).length}</strong> repos for @{ghUser} — select projects to include
                      </div>
                      <div className="repo-grid">
                        {ghData.repos.filter(r => !r.fork).map(repo => (
                          <div key={repo.id} className={`repo-card ${selRepos.find(r=>r.id===repo.id)?"sel":""}`} onClick={() => toggleRepo(repo)}>
                            {selRepos.find(r=>r.id===repo.id) && <div className="check-mark">✓</div>}
                            <div className="repo-name">{repo.name}</div>
                            <div className="repo-desc">{repo.description || "—"}</div>
                            <div className="repo-foot">
                              {repo.language && <span className="chip">{repo.language}</span>}
                              <span className="chip">⭐{repo.stargazers_count}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {importTab === "linkedin" && (
                <div className="card">
                  <div className="card-head"><span className="card-title">LinkedIn JSON Export</span></div>
                  <div className="alert alert-em" style={{ marginBottom: 14 }}>
                    <span>Export: LinkedIn → Settings → Data Privacy → Get a copy of your data → JSON format</span>
                  </div>
                  <div className="field">
                    <label className="label">Paste profile JSON</label>
                    <textarea className="textarea" style={{ minHeight: 160, fontFamily: "'Geist Mono', monospace", fontSize: "0.7rem" }}
                      placeholder='{ "firstName": "...", "positions": [...] }' value={liRaw} onChange={e => setLiRaw(e.target.value)} />
                  </div>
                  <button className="btn btn-em" style={{ marginTop: 10 }} disabled={!liRaw.trim()} onClick={parseLI}>Parse</button>
                  {liData && <div className="alert alert-ok" style={{ marginTop: 10 }}>✓ LinkedIn data loaded</div>}
                </div>
              )}
            </>
          )}

          {/* ── MANUAL ── */}
          {page === "manual" && (
            <>
              <div className="page-head">
                <div className="page-title">Manual Entry</div>
                <div className="page-sub">Fill in or supplement your imported data</div>
              </div>
              <div className="card">
                <div className="card-head"><span className="card-title">Personal</span></div>
                <div className="g2">
                  {[["name","Full Name","Jane Smith"],["email","Email","jane@example.com"],["phone","Phone","+1 555 0100"],["location","Location","New York, NY"],["title","Current Title","Software Engineer"]].map(([k,l,p]) => (
                    <div className="field" key={k}>
                      <label className="label">{l}</label>
                      <input className="input" placeholder={p} value={manual[k]} onChange={e => setManual(m=>({...m,[k]:e.target.value}))} />
                    </div>
                  ))}
                </div>
              </div>
              <div className="card">
                <div className="card-head"><span className="card-title">Summary</span></div>
                <textarea className="textarea" placeholder="Brief professional summary…" value={manual.summary} onChange={e => setManual(m=>({...m,summary:e.target.value}))} />
              </div>
              <div className="card">
                <div className="card-head"><span className="card-title">Skills</span></div>
                <textarea className="textarea" style={{ minHeight: 60 }} placeholder="Python, React, AWS, Docker…" value={manual.skills} onChange={e => setManual(m=>({...m,skills:e.target.value}))} />
              </div>
            </>
          )}

          {/* ── TARGET ── */}
          {page === "target" && (
            <>
              <div className="page-head">
                <div className="page-title">Job Target</div>
                <div className="page-sub">Define the role — we'll weave in every keyword</div>
              </div>
              <div className="card">
                <div className="card-head"><span className="card-title">Target Role</span></div>
                <div className="field">
                  <label className="label">Job title</label>
                  <input className="input" placeholder="e.g. Senior Backend Engineer" value={jobRole} onChange={e => setJobRole(e.target.value)} />
                </div>
                <div className="kw-row" style={{ marginTop: 10 }}>
                  {["Software Engineer","Full Stack Developer","ML Engineer","Data Scientist","DevOps Engineer","Product Manager"].map(r => (
                    <span key={r} className="kw kw-quick" onClick={() => setJobRole(r)}>{r}</span>
                  ))}
                </div>
              </div>
              <div className="card">
                <div className="card-head">
                  <span className="card-title">Job Description</span>
                  <span style={{ fontSize: "0.68rem", color: "var(--faint)" }}>optional · recommended</span>
                </div>
                <textarea className="textarea" style={{ minHeight: 200 }} placeholder="Paste the full job description for precise keyword matching…" value={jobDesc} onChange={e => setJobDesc(e.target.value)} />
                {jobDesc.length > 80 && <div className="alert alert-ok" style={{ marginTop: 10 }}>✓ {jobDesc.split(/\s+/).length} words · keywords will be extracted</div>}
              </div>
            </>
          )}

          {/* ── GENERATE ── */}
          {page === "generate" && (
            <>
              <div className="page-head">
                <div className="page-title">Generate</div>
                <div className="page-sub">AI builds two tailored, ATS-optimized resume variants</div>
              </div>
              <div className="card">
                <div className="card-head"><span className="card-title">Readiness</span></div>
                {[
                  [ghData,      "GitHub connected",    ghData ? `@${ghUser} · ${selRepos.length} repos` : ""],
                  [liData,      "LinkedIn loaded",     "Profile parsed"],
                  [manual.name, "Personal info",       manual.name],
                  [jobRole,     "Target role set",     jobRole],
                  [jobDesc,     "Job description",     "Keywords ready"],
                ].map(([ok, label, sub], i) => (
                  <div key={i} className="readiness-row">
                    <div className={`r-check ${ok?"ok":"no"}`}>{ok?"✓":"○"}</div>
                    <div>
                      <div className="r-label" style={{ color: ok ? "var(--text)" : "var(--sub)" }}>{label}</div>
                      {ok && <div className="r-sub">{sub}</div>}
                    </div>
                  </div>
                ))}
              </div>

              {!jobRole && <div className="alert alert-warn">Set a target role before generating</div>}

              {generating ? (
                <div className="loading-frame card">
                  <div className="spin big-spin" />
                  <div className="loading-msg">{genStep}</div>
                </div>
              ) : (
                <button className="btn btn-em" style={{ fontSize: "0.9rem", padding: "11px 24px", alignSelf: "flex-start" }} onClick={generate} disabled={!jobRole}>
                  ⚡ Generate Resume
                </button>
              )}

              {result && (
                <div className="alert alert-ok" style={{ cursor: "pointer" }} onClick={() => setPage("output")}>
                  ✓ Done — ATS score {result.atsScore} · <u>View output →</u>
                </div>
              )}
            </>
          )}

          {/* ── OUTPUT ── */}
          {page === "output" && (
            <>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div className="page-head">
                  <div className="page-title">Output</div>
                  <div className="page-sub">{result ? `ATS ${result.atsScore} · ${result.variants?.[activeVar]?.label}` : "Generate a resume first"}</div>
                </div>
                {result && (
                  <div style={{ display: "flex", gap: 8 }}>
                    <button className="btn btn-ghost btn-sm" onClick={copyText}>{copied ? "✓ Copied" : "Copy text"}</button>
                    <button className="btn btn-green btn-sm" onClick={saveResume}>Save</button>
                  </div>
                )}
              </div>

              {!result ? (
                <div className="card empty-state">
                  <div className="empty-icon">▤</div>
                  <div className="empty-title">No output yet</div>
                  <div className="empty-sub">Go to Generate to build your resume</div>
                  <button className="btn btn-em" style={{ marginTop: 16 }} onClick={() => setPage("generate")}>Generate →</button>
                </div>
              ) : (
                <>
                  {/* ATS */}
                  <div className="card">
                    <div className="card-head"><span className="card-title">ATS Analysis</span></div>
                    <div className="score-block">
                      <ATSRing score={result.atsScore} />
                      <div className="bars">
                        {Object.entries(result.atsBreakdown || {}).map(([k, v]) => (
                          <div key={k} className="bar-row">
                            <span className="bar-label">{k}</span>
                            <div className="bar-track"><div className="bar-fill" style={{ width: `${v}%`, background: v>=80?"var(--green)":v>=60?"var(--amber)":"var(--red)" }} /></div>
                            <span className="bar-val">{v}</span>
                          </div>
                        ))}
                      </div>
                      <div className="suggestions" style={{ minWidth: 180 }}>
                        <div className="sug-title">Suggestions</div>
                        {(result.suggestions || []).map((s, i) => <div key={i} className="sug-item">{s}</div>)}
                      </div>
                    </div>
                    {result.missingKeywords?.length > 0 && (
                      <div style={{ marginTop: 14 }}>
                        <div className="sug-title">Missing keywords</div>
                        <div className="kw-row">{result.missingKeywords.map((k, i) => <span key={i} className="kw kw-miss">{k}</span>)}</div>
                      </div>
                    )}
                  </div>

                  {/* Variants */}
                  <div className="card">
                    <div className="card-head"><span className="card-title">Variants</span></div>
                    <div className="var-grid">
                      {result.variants.map((v, i) => (
                        <div key={i} className={`var-card ${activeVar===i?"sel":""}`} onClick={() => setActiveVar(i)}>
                          <div style={{ display:"flex", justifyContent:"space-between" }}>
                            <div className="var-name">{v.label}</div>
                            {activeVar===i && <span style={{ color:"var(--em)", fontSize:"0.7rem" }}>selected</span>}
                          </div>
                          <div className="var-desc">{v.focus}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* View tabs */}
                  <div className="tabs">
                    {[["preview","Preview"],["text","Plain text"]].map(([t,l]) => (
                      <div key={t} className={`tab ${outputTab===t?"active":""}`} onClick={() => setOutputTab(t)}>{l}</div>
                    ))}
                  </div>

                  {outputTab === "preview" && <ResumeSheet resume={result.variants[activeVar]?.resume} />}

                  {outputTab === "text" && (() => {
                    const v = result.variants[activeVar].resume;
                    const ct = v.contact || {};
                    return (
                      <div style={{ position: "relative" }}>
                        <div className="pre">{[
                          v.name, v.title, [ct.email,ct.phone,ct.location].filter(Boolean).join(" · "), "",
                          "── SUMMARY", v.summary, "",
                          "── EXPERIENCE",
                          ...(v.experience||[]).flatMap(e=>[`\n${e.title} | ${e.company} | ${e.date}`, ...(e.bullets||[]).map(b=>`  • ${b}`)]),
                          "\n── PROJECTS",
                          ...(v.projects||[]).map(p=>`  ${p.name} (${p.tech})\n  ${p.description}`),
                          "\n── SKILLS",
                          `  Technical: ${(v.skills?.technical||[]).join(", ")}`,
                          `  Soft: ${(v.skills?.soft||[]).join(", ")}`,
                          "\n── EDUCATION",
                          ...(v.education||[]).map(e=>`  ${e.degree} — ${e.school} (${e.year})`)
                        ].join("\n")}</div>
                        <button className="btn btn-ghost btn-xs" style={{ position:"absolute", top:10, right:10 }} onClick={copyText}>{copied?"✓":"Copy"}</button>
                      </div>
                    );
                  })()}
                </>
              )}
            </>
          )}

          {/* ── SAVED ── */}
          {page === "saved" && (
            <>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
                <div className="page-head">
                  <div className="page-title">Saved</div>
                  <div className="page-sub">{saved.length} resume{saved.length!==1?"s":""} stored</div>
                </div>
                {gistSync && (
                  <button className="btn btn-ghost btn-sm" onClick={pullGist} disabled={syncing}>
                    {syncing ? <><span className="spin" />Syncing</> : "⇅ Pull from Gist"}
                  </button>
                )}
              </div>
              {saved.length === 0 ? (
                <div className="card empty-state">
                  <div className="empty-icon">◈</div>
                  <div className="empty-title">No saved resumes</div>
                  <div className="empty-sub">Generate and save a resume to see it here</div>
                </div>
              ) : (
                <div className="saved-list">
                  {saved.map(r => (
                    <div key={r.id} className="saved-row">
                      <div className="saved-icon">▤</div>
                      <div className="saved-info">
                        <div className="saved-role">{r.role}</div>
                        <div className="saved-meta">{r.variant} · {r.date}</div>
                      </div>
                      <div className="saved-score" style={{ color: scoreColor(r.score) }}>{r.score}</div>
                      <div className="saved-actions">
                        <button className="btn btn-ghost btn-sm" onClick={() => { setResult(r.data); setActiveVar(r.activeVar||0); setJobRole(r.role); setPage("output"); }}>View</button>
                        <button className="btn btn-red btn-sm" onClick={() => persist(saved.filter(s=>s.id!==r.id))}>×</button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}

          {/* ── SETTINGS ── */}
          {page === "settings" && (
            <>
              <div className="page-head">
                <div className="page-title">Settings</div>
                <div className="page-sub">Configure sync and preferences</div>
              </div>

              <div className="card">
                <div className="card-head"><span className="card-title">GitHub Gist Sync</span></div>
                <div className="settings-group">
                  <div className="settings-row">
                    <div>
                      <div className="settings-label">Enable Gist sync</div>
                      <div className="settings-desc">Saves resumes to a private GitHub Gist — accessible from any device</div>
                    </div>
                    <div className={`toggle ${gistSync?"on":""}`} onClick={() => setGistSync(s=>!s)} />
                  </div>
                  {gistSync && (
                    <div className="settings-row">
                      <div style={{ flex:1 }}>
                        <div className="settings-label">Personal Access Token</div>
                        <div className="settings-desc">Needs <span className="code">gist</span> scope only — <a href="https://github.com/settings/tokens/new?scopes=gist" target="_blank" rel="noreferrer" style={{ color:"var(--em)" }}>create one here</a></div>
                        <div style={{ display:"flex", gap:8, marginTop:8 }}>
                          <input className="input" type="password" placeholder="ghp_xxxxxxxxxxxx" value={gistToken} onChange={e => setGistToken(e.target.value)} style={{ flex:1 }} />
                          <button className="btn btn-ghost btn-sm" onClick={pullGist} disabled={!gistToken||syncing}>
                            {syncing ? <span className="spin" /> : "Test & Pull"}
                          </button>
                        </div>
                        {gistStatus && (
                          <div className="sync-status" style={{ marginTop:8, color: gistStatus==="error"?"var(--red)":gistStatus==="synced"||gistStatus==="pulled"?"var(--green)":"var(--sub)" }}>
                            {gistStatus==="synced"&&"✓ Synced to Gist"}
                            {gistStatus==="pulled"&&"✓ Pulled from Gist"}
                            {gistStatus==="pulling"&&<><span className="spin"/>Pulling…</>}
                            {gistStatus==="error"&&"✕ Error — check your token"}
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="card">
                <div className="card-head"><span className="card-title">Local Storage</span></div>
                <div className="settings-row">
                  <div>
                    <div className="settings-label">Stored resumes</div>
                    <div className="settings-desc">{saved.length} resumes saved in this browser</div>
                  </div>
                  <button className="btn btn-red btn-sm" onClick={() => { if(confirm("Clear all saved resumes?")) persist([]); }}>Clear all</button>
                </div>
              </div>

              <div className="card">
                <div className="card-head"><span className="card-title">Deploy to GitHub Pages</span></div>
                <div style={{ fontSize:"0.78rem", color:"var(--sub)", lineHeight:1.8 }}>
                  <div style={{ marginBottom:8 }}>1. Download the project files from this conversation</div>
                  <div style={{ marginBottom:8 }}>2. Run <span className="code">npm install</span> then <span className="code">npm run build</span></div>
                  <div style={{ marginBottom:8 }}>3. Push the <span className="code">dist/</span> folder to a GitHub repo's <span className="code">gh-pages</span> branch</div>
                  <div style={{ marginBottom:8 }}>4. Enable Pages in repo Settings → Pages → Source: gh-pages</div>
                  <div>Your app will be live at <span className="code">https://yourusername.github.io/repo-name</span></div>
                  <div style={{ marginTop:12 }} className="alert alert-em">The app is fully static — no backend needed. Gist sync handles persistence across devices.</div>
                </div>
              </div>
            </>
          )}

        </main>
      </div>
    </>
  );
}
