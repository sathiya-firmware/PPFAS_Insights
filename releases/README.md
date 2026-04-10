# Portfolio Comparison App - Version Backups

This directory contains version backups of the Portfolio Comparison application.

## Version History

### v0.7.0 (April 10, 2026) - CURRENT
**Multi-Segment + March 2026 Release**
- Added Feb 2026 -> Mar 2026 comparison support
- Added Foreign Equity and REIT collapsible segment cards
- Added segment-level copy prompts and price editing
- Removed hardcoded default market prices (live/manual only)
- Added Yahoo Finance ticker-link fallback when live price is unavailable

**Location**: `portfolio-comparison-v0.7.0-source-2026-04-10.zip`

---

### v0.6.0 (March 17, 2026)
**Data Persistence & Bug Fixes**
- Moved `localStorage` to permanent filesystem storage via Node.js (`data/`)
- Added Jan 2026 → Feb 2026 Comparison Data
- Fixed Kotak Mahindra Bank and Multi Commodity Exchange quantity tracking
- Fixed `undefined` bug in clipboard copy functionality
- Ensured default chart tab loads the latest months immediately

**Location**: `portfolio-comparison-v0.6.0-source-2026-03-17.zip`

---

### v0.5.0 (February 12, 2026)
**Major Feature Release**
- Real-time NSE price integration with Yahoo Finance
- Target allocation planning system
- Portfolio weight analysis (% of Total column)
- Extended to 2026 data coverage
- UI/UX enhancements

**Location**: `backup-v0.5.0/`
**Files**: 16 files backed up
**See**: `backup-v0.5.0/CHANGELOG.md` for detailed changes

---

### v0.4.0
**Features**:
- Copy-to-clipboard for stock names
- Column visibility toggle
- Improved table formatting
- Full-row hover highlighting

**Location**: `backup-v0.4.0/`

---

## Backup Structure

Each backup contains:
- All source code files (`src/`)
- Configuration files (package.json, tsconfig.json, etc.)
- Documentation (`docs/`)
- Server files (server.js for v0.5.0+)
- CHANGELOG.md with version details

## How to Restore a Version

1. Navigate to the desired backup directory
2. Copy all files to the main project directory
3. Run `npm install` to install dependencies
4. Run `npm run dev` (or `npm run dev:all` for v0.5.0+)

## Notes

- Backups do not include `node_modules/` or `dist/` directories
- User data (localStorage) is now migrated to the `data/` folder on disk for v0.6.0+
- User data (localStorage) is stored in browser and not affected by version changes
- Always test backups in a separate directory before overwriting current version
