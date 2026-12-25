# AI Usage Disclosure — L10 (Basmala Jamal)

This document summarizes how AI tools (**Antigravity** and **Gemini**) were used throughout the **L10 Full-Stack GAI** project across stages **B1–B5**.

## Stage-by-Stage Summary

### B1 — Personal Agent Card (`site/index.html`)
- Used **Antigravity** and **Gemini** to design and generate the single-file Hebrew right-to-left (`dir="rtl"`, `lang="he"`) personal AI agent page with inline responsive CSS and zero external libraries or frameworks.
- Iterated on the Hebrew copy for fields of study (*Technology Management, Communications, and AI Agents*), agent capabilities, and required tools, then deployed to **Cloudflare Workers & Pages** and verified the layout on mobile.

### B2 — Chef Allergy-Check JSON Worker (`worker/worker.js`)
- Used **Antigravity** and **Gemini** to build the Cloudflare Worker (`export default { fetch }`) representing a small restaurant chef who knows 3 Hebrew dishes and their nut allergen status.
- Included structured JSON responses (`dish`, `nuts`, `answer`), a concise Hebrew `404` error for unknown dishes, and CORS headers (`Access-Control-Allow-Origin: *`), validated locally with Node before deploying to Cloudflare Workers.

### B3 — Live Menu `fetch()` Integration & Architecture Diagram (`site/index.html`, `diagram.md`)
- Used **Antigravity** and **Gemini** to add the 3-dish menu and **"יש בזה אגוזים?"** buttons to `site/index.html`, wire client-side `fetch()` calls to `https://chef-kitchen-basmala.jamalbasmala907.workers.dev?dish=N`, and display only `data.answer` with conditional border colors (orange/red if `nuts: true`, green if `nuts: false`).
- Generated the Mermaid `sequenceDiagram` in [`diagram.md`](diagram.md) visualizing the complete round trip (`Phone -> Pages/Workers Static Site -> Chef Worker -> Back`).

### B4 — Local Tunnel Page & Troubleshooting (`local/hello.html`, Python & `cloudflared`)
- Used **Antigravity** and **Gemini** to create the self-contained [`local/hello.html`](local/hello.html) page displaying *"You are now inside my laptop"* with a live JavaScript clock.
- Used AI guidance to troubleshoot running the local Python HTTP server on Windows (resolving the Windows Store `python` alias by switching to `py` / `uv`) and launching the `cloudflared` Quick Tunnel (resolving an initial `502` error, verifying live access over a 4G mobile network, and confirming `HTTP 502` after shutting down the tunnel with `Ctrl+C`).

### B5 — Documentation & Polish (`README.md`, `ai-usage.md`)
- Used **Antigravity** and **Gemini** to polish [`README.md`](README.md) with badges, a structured Live Deployments table, the embedded Mermaid diagram, all B1–B4 screenshots from `screens/`, repository structure, and `.gitignore` hygiene confirmation, as well as drafting this `ai-usage.md` disclosure.

## Human Review & Ownership

All Cloudflare deployments, live browser/API tests, mobile 4G tunnel checks, screenshot captures, and final code and documentation reviews were executed and verified directly by **Basmala Jamal**.
