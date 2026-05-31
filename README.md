<div align="center">

# 📦 StockPulse

**Real-time inventory tracking for retail.**

[![Next.js](https://img.shields.io/badge/Next.js-14-black?style=flat-square&logo=next.js&logoColor=white)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38BDF8?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-12-E91E63?style=flat-square&logo=framer&logoColor=white)](https://framer.com/motion)
[![License: MIT](https://img.shields.io/badge/license-MIT-22C55E?style=flat-square)](./LICENSE)
[![Status: Prototype](https://img.shields.io/badge/status-prototype-F59E0B?style=flat-square)](#roadmap)

**[Live Demo →](https://sujeethm.com/stockpulse)**&nbsp;&nbsp;·&nbsp;&nbsp;
**[Portfolio](https://sujeethm.com)**&nbsp;&nbsp;·&nbsp;&nbsp;
**[Report a bug](https://github.com/sanjay28/stockpulse/issues/new?template=bug_report.md)**

<br />

> A product concept demonstrating how modern inventory management could feel.
> Built as a portfolio project — not a production SaaS, but designed as one.

</div>

---

## Overview

StockPulse is a **frontend prototype** for a real-time inventory platform — the kind of tool retail and warehouse teams actually want to use.

It shows live stock levels across locations, surfaces low-stock alerts before shelves go empty, and automates supplier reordering — all in one polished dashboard.

Built by **[Sujeeth M](https://sujeethm.com)** — IT & full-stack developer.

---

## Features

| Feature | Status |
|---|---|
| Animated stock-intake demo | ✅ Implemented |
| Live inventory dashboard | ✅ UI prototype |
| Sparkline charts with hover tooltips | ✅ Implemented |
| Low-stock & out-of-stock alerts | ✅ UI prototype |
| Barcode scanning | ✅ Architecture ready |
| Supplier auto-reorder workflow | ✅ Architecture ready |
| Real-time sync (WebSockets) | ✅ Architecture ready |
| Dark / light mode | ✅ Implemented |
| Annual / monthly pricing toggle | ✅ Implemented |
| Fully responsive | ✅ Implemented |
| Authentication | 🔜 Planned |
| Multi-location reporting | 🔜 Planned |

---

## Tech Stack

| Layer | Technology | Purpose |
|---|---|---|
| **Framework** | [Next.js 14](https://nextjs.org) | App Router, server + client components |
| **Language** | [TypeScript 5](https://typescriptlang.org) | Type safety throughout |
| **Styling** | [Tailwind CSS 3](https://tailwindcss.com) | Utility-first CSS |
| **Animation** | [Framer Motion 12](https://framer.com/motion) | Page and micro animations |
| **Icons** | [Lucide React](https://lucide.dev) | Icon system |
| **Realtime** | [WebSockets](https://developer.mozilla.org/docs/Web/API/WebSockets_API) | Live stock sync (planned) |
| **Database** | [MongoDB](https://mongodb.com) | Inventory data layer (planned) |
| **Runtime** | [Node.js](https://nodejs.org) | API services (planned) |
| **Deployment** | [Docker](https://docker.com) | Containerized services (planned) |

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm / yarn / pnpm

### Installation

```bash
git clone https://github.com/sanjay28/stockpulse.git
cd stockpulse
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

> **Note:** The landing page and dashboard preview work with **no environment variables**.
> Realtime sync, barcode, and supplier features require API keys.

---

## Environment Variables

See [`.env.example`](.env.example) — copy it to `.env.local` and fill in values:

```env
NEXT_PUBLIC_APP_URL=http://localhost:3000
MONGODB_URI="mongodb://localhost:27017/stockpulse"
NEXT_PUBLIC_WS_URL=ws://localhost:3001
SUPPLIER_API_KEY=...
```

---

## Project Structure

```
stockpulse/
├── app/
│   ├── globals.css          # Design tokens (CSS custom properties)
│   ├── layout.tsx           # Root layout + SEO metadata
│   └── page.tsx             # Landing page (assembly component)
├── components/
│   ├── AnimatedScan.tsx     # Hero stock-intake animation
│   ├── Dashboard.tsx        # Interactive dashboard mockup
│   ├── Footer.tsx
│   ├── GithubIcon.tsx       # Inline SVG icon
│   ├── Hero.tsx
│   ├── HowItWorks.tsx       # 3-step flow with inline mockups
│   ├── Navbar.tsx
│   ├── Pricing.tsx          # Monthly/annual toggle
│   └── Sparkline.tsx        # SVG sparkline chart
├── lib/
│   ├── data.ts              # Demo data, constants, URLs
│   └── types.ts             # TypeScript interfaces
├── providers/
│   └── ThemeProvider.tsx    # next-themes wrapper
├── .env.example
├── CHANGELOG.md
├── LICENSE
└── README.md
```

---

## Roadmap

### v0.1 — UI Prototype ✅ *(current)*
- [x] Landing page with animated stock-intake demo
- [x] Dashboard mockup — stats, chart, stock table
- [x] Interactive inventory-value chart (hover tooltip per month)
- [x] How it works — 3-step flow with UI mockups
- [x] Pricing with monthly/annual toggle
- [x] Dark/light mode

### v0.2 — Core Backend 🔜
- [ ] NextAuth authentication
- [ ] MongoDB schema + Node.js API
- [ ] Product & SKU CRUD
- [ ] Multi-location stock model
- [ ] Real data in dashboard

### v0.3 — Realtime & Automation 🔜
- [ ] WebSocket live stock sync
- [ ] Barcode scanning (goods-in & sale)
- [ ] Reorder points + low-stock alerts
- [ ] Supplier purchase-order automation
- [ ] Dockerized deployment

### v1.0 🔜
- [ ] Multi-location reporting
- [ ] Team accounts & roles
- [ ] CSV / export
- [ ] Mobile scanner app

---

## Contributing

Issues and PRs are welcome.

1. Fork → branch → commit → PR
2. Commit style: `feat:`, `fix:`, `refactor:`, `docs:`

---

## License

[MIT](./LICENSE) © 2025 [Sujeeth M](https://sujeethm.com)

---

<div align="center">
  Built by <a href="https://sujeethm.com">Sujeeth M</a>
  &nbsp;·&nbsp;
  <a href="https://sujeethm.com/stockpulse">Live Demo</a>
  &nbsp;·&nbsp;
  <a href="https://linkedin.com/in/sujeethmahesvaramoorthy">LinkedIn</a>
</div>
