# Portfolio Comparison App

A React + TypeScript application for analyzing month-to-month changes in PPFAS portfolio holdings across Domestic Equity, Foreign Equity, and REIT segments.

## Version
Current Version: **0.8.0** (Updated: Aug 11, 2026)

## What's New in v0.8.0

1. Added Jun 2026 -> Jul 2026 comparison support (along with Apr, May, Jun).
2. Added automated update scripts for faster monthly data integration (`update_june.cjs`, `update_july.cjs`).
3. Added collapsible Foreign Equity and REIT segment tables.
4. Enabled price editing across all segments.
5. Added exchange-specific copy prompts (NSE, NASDAQ/NYSE).
6. Added currency-aware formatting (`₹ Cr` and `$M`).
7. Added Yahoo Finance ticker-link fallback when live price is unavailable.

## Quick Start

### 1) Install Dependencies

```bash
npm install
```

### 2) Run App + API Together

```bash
npm run dev:all
```

This starts:
- Frontend: `http://localhost:5173`
- Backend API: `http://localhost:3001`

### 3) Production Build

```bash
npm run build
```

## Run on Another Machine

1. Copy or extract the v0.7.0 source package.
2. Open terminal in the extracted folder.
3. Run:

```bash
npm install
npm run dev:all
```

Notes:
- Install Python dependencies separately only if you need Excel parsing scripts.
- No preloaded default market prices are used; live API/manual prices only.

## Project Structure

```text
.
├── 0_PPFAS_Holdings/              # Source report files and parsing helpers
├── data/                          # Persisted app data (prices, targets)
├── docs/                          # USER_GUIDE and monthly update guide
├── src/
│   ├── components/PortfolioComparison.tsx
│   ├── utils/storage.ts
│   ├── main.tsx
│   └── style.css
├── server.js                      # Express API for Yahoo Finance prices
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── tsconfig.json
├── tsconfig.node.json
└── vite.config.ts
```

## Documentation

- `docs/USER_GUIDE.md`
- `docs/MONTHLY_UPDATE_GUIDE.md`

## Release History

- **v0.8.0** - Added April to July 2026 data, automated monthly update scripts
- **v0.7.0** - Multi-segment support, Mar-2026 data, live-price fallback cleanup
- **v0.6.0** - Data persistence refactor and Feb-2026 integration
- **v0.5.0** - Real-time NSE pricing and target allocation planning

## License

Private use only.
