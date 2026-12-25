# L10 — הסוכן שלי (Basmala Jamal)

![Cloudflare Workers](https://img.shields.io/badge/Cloudflare%20Workers-F38020?style=for-the-badge&logo=cloudflareworkers&logoColor=white)
![Static Site](https://img.shields.io/badge/Static%20Site-HTML%2FCSS%2FJS%20RTL-4338CA?style=for-the-badge)
![Python Local Server](https://img.shields.io/badge/Python%20Local%20Server-3776AB?style=for-the-badge&logo=python&logoColor=white)
![Cloudflared Tunnel](https://img.shields.io/badge/Cloudflared%20Tunnel-0F766E?style=for-the-badge&logo=cloudflare&logoColor=white)
![Status: Complete](https://img.shields.io/badge/Status-Complete-16A34A?style=for-the-badge)

## Overview

A complete **Full-Stack Generative AI (L10)** web & edge deployment project by **Basmala Jamal** (**Technology Management, Communications, and AI Agents**).

The project brings together four connected building blocks:
- **B1 — Personal AI Agent Card (`site/index.html`)**: A single-file, responsive Hebrew right-to-left (`dir="rtl"`) page introducing **בסמלה (Basmala)**'s future AI agent bridging product/management workflows with strategic and audience communications.
- **B2 — Chef Allergy-Check API (`worker/worker.js`)**: A serverless Cloudflare Worker returning JSON dish allergen checks in Hebrew with CORS enabled (`Access-Control-Allow-Origin: *`).
- **B3 — Live Full-Stack Integration (`site/index.html` + `diagram.md`)**: Interactive restaurant menu buttons inside the personal site that call the Chef Worker live via `fetch()` and style the Hebrew answer according to allergen status.
- **B4 — Local Server & Quick Tunnel (`local/hello.html`)**: A self-contained local page served from the laptop and temporarily exposed over HTTPS via `cloudflared` Quick Tunnel, verified live on a 4G mobile network and confirmed closed afterward.

---

## Live Deployments & Endpoints

| Stage | Component | URL / Endpoint | Status & Notes |
| :---: | :--- | :--- | :--- |
| **B1 / B3** | **Personal Agent Site** | https://agent-card-basmala.jamalbasmala907.workers.dev/ | Live — Hebrew RTL card + interactive Chef menu |
| **B2** | **Chef JSON Worker** | https://chef-kitchen-basmala.jamalbasmala907.workers.dev/ | Live — Example query: [`?dish=1`](https://chef-kitchen-basmala.jamalbasmala907.workers.dev/?dish=1) |
| **B4** | **Temporary Quick Tunnel** | `https://consolidation-some-doctor-disposition.trycloudflare.com/hello.html` | Closed (`HTTP 502`) — Tested live on 4G mobile at **2026-12-26 00:58 IST**, then stopped via `Ctrl+C` |

---

## Architecture Diagram

Full request/response round trip from a mobile browser to the Cloudflare Static Site, to the Chef Worker API, and back (source: [diagram.md](diagram.md)):

```mermaid
sequenceDiagram
    autonumber
    actor Phone as Phone
    participant Site as Pages / Workers Static Site
    participant Chef as Chef Worker

    Phone->>Site: GET https://agent-card-basmala.jamalbasmala907.workers.dev/
    Site-->>Phone: 200 OK — site/index.html (Hebrew RTL page + inline JS)

    Note over Phone: User clicks "יש בזה אגוזים?" for dish 1, 2, or 3

    Phone->>Chef: GET https://chef-kitchen-basmala.jamalbasmala907.workers.dev?dish=N
    Chef-->>Phone: 200 OK — JSON { dish, nuts, answer } + Access-Control-Allow-Origin: *

    Note over Phone: Displays only data.answer (orange/red border if nuts=true, green if false)
```

---

## Visual Showcase / Screenshots

### B1 — Personal Hebrew RTL Agent Card on Mobile
Deployed `site/index.html` viewed on mobile, showcasing the RTL layout, study fields, future AI agent capabilities, and 3 core tools.

| Hero & Profile | Capabilities Overview | Capabilities & Tools | Tools Grid | Mobile Footer View |
| :---: | :---: | :---: | :---: | :---: |
| <img src="screens/b1-phone%201.jpeg" alt="B1 Mobile Screenshot 1" width="180" /> | <img src="screens/b1-phone%202.jpeg" alt="B1 Mobile Screenshot 2" width="180" /> | <img src="screens/b1-phone%203.jpeg" alt="B1 Mobile Screenshot 3" width="180" /> | <img src="screens/b1-phone%204.jpeg" alt="B1 Mobile Screenshot 4" width="180" /> | <img src="screens/b1-phone%205.jpeg" alt="B1 Mobile Screenshot 5" width="180" /> |

### B2 — Chef JSON Cloudflare Worker Responses
Live queries against `chef-kitchen-basmala.jamalbasmala907.workers.dev` returning structured JSON (`dish`, `nuts`, `answer`) in Hebrew and error handling for unknown dishes.

| JSON Response 1 | JSON Response 2 | Worker Live Endpoint Check |
| :---: | :---: | :---: |
| <img src="screens/b2-json%201.png" alt="B2 JSON Response 1" width="280" /> | <img src="screens/b2-json%202.png" alt="B2 JSON Response 2" width="280" /> | <img src="screens/b2-json%203.png" alt="B2 JSON Response 3" width="280" /> |

### B3 — Interactive Menu Calling the Chef Worker (`fetch()`)
Clicking **"יש בזה אגוזים?"** next to each dish fetches live JSON from the Chef Worker and displays only `data.answer` with an orange/red border when `nuts: true` and a green border when `nuts: false`.

| Mobile View | Desktop View |
| :---: | :---: |
| <img src="screens/b3-button%201.jpeg" alt="B3 Live Menu Button Mobile" width="240" /> | <img src="screens/b3-button%202.png" alt="B3 Live Menu Button Desktop" width="520" /> |

### B4 — Local Server & Cloudflare Quick Tunnel (Open vs. Closed)
Serving `local/hello.html` directly from the laptop through `cloudflared` at **2026-12-26 00:58 IST**, verified live over 4G mobile and confirmed unreachable (`Error 502`) immediately after closing the tunnel with `Ctrl+C`.

| Tunnel Open (Live on 4G Mobile) | Tunnel Closed (`Ctrl+C` -> HTTP 502) |
| :---: | :---: |
| <img src="screens/b4-tunnel-open.jpeg" alt="B4 Quick Tunnel Open on 4G" width="280" /> | <img src="screens/b4-tunnel-closed.jpeg" alt="B4 Quick Tunnel Closed Error 502" width="280" /> |

---

## Repository Structure

```text
L10/
├── site/
│   └── index.html          # Single-file Hebrew RTL personal agent card + live Chef menu UI
├── worker/
│   └── worker.js           # Cloudflare Worker Chef API (3 Hebrew dishes, nuts flag, CORS)
├── local/
│   └── hello.html          # Self-contained local page with live JS clock for tunnel testing
├── screens/                # Mobile and desktop verification screenshots (B1–B4)
├── diagram.md              # Standalone Mermaid full round-trip architecture diagram
├── server.py               # Local MCP server
├── ai-usage.md             # Summary of AI tools (Antigravity & Gemini) used across B1–B5
├── README.md               # Project documentation and deployment showcase
└── .gitignore              # Excludes local binaries, secrets, logs, and Python cache
```

---

## Security & Hygiene

Local runtime binaries, environment secrets, and log files (`cloudflared.exe`, `.env`, and `*.log`) are strictly excluded from version control via [`.gitignore`](.gitignore) and are never tracked in Git.

## AI Usage Disclosure

See [ai-usage.md](ai-usage.md) for a concise stage-by-stage breakdown of how **Antigravity** and **Gemini** assisted across **B1–B5**.
