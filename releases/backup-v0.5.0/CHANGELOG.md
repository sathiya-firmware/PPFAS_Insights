# Version 0.5.0 - Major Feature Release
**Release Date**: February 12, 2026

## Major Features Added

### 1. Real-Time Market Integration
- Integrated Yahoo Finance API for real-time NSE stock prices
- Auto-refresh every 60 seconds with visual feedback
- Manual refresh button for on-demand updates
- Clickable Yahoo Finance links on Current NSE Price column
- Persistent caching of market prices with localStorage
- Backend Express server on port 3001 for API proxy

### 2. Target Allocation Planning System
- New "Target Total Invested" input field
- Automatic Target Cash calculation based on portfolio proportions
- Target Qty calculation (Target Cash ÷ Jan 2026 Low Price)
- Rounded quantities with minimum threshold (< 1 = 0)
- Conditional column display (only when target is set)
- Persistent storage for target amount

### 3. Portfolio Weight Analysis
- New "% of Total" column showing investment allocation percentage
- Helps identify concentration risks
- Rounded to whole percentages for clarity
- Shows "-" for non-invested stocks

### 4. Extended Time Coverage
- Added 2026 data coverage (Jan 2025 - Jan 2026)
- Year selection tabs (2025 / 2026)
- Default landing page: Dec 2025 vs Jan 2026

### 5. UI/UX Enhancements
- Column reordering for better data flow
- Jan 2026 Low always visible (critical for buying decisions)
- Streamlined sorting (only Change Rs and Change % sortable)
- Center-aligned column headers for consistency
- Target Qty center-aligned for better visibility
- Improved button states and visual feedback

## Technical Improvements
- Backend server (server.js) with Express for API handling
- Yahoo Finance API integration with CORS support
- 1-minute price caching to reduce API calls
- Concurrent development mode (npm run dev:all)
- Enhanced localStorage usage for data persistence

## Files Modified
- `src/components/PortfolioComparison.tsx` - Main component with all new features
- `server.js` - NEW: Backend API server for price fetching
- `package.json` - Added dependencies: express, cors, axios, concurrently
- `docs/USER_GUIDE.md` - Comprehensive documentation update

## Breaking Changes
None - Fully backward compatible with existing saved data

## Known Issues
None reported

## Upgrade Notes
1. Run `npm install` to install new dependencies
2. Use `npm run dev:all` to start both frontend and backend
3. All existing data (prices, settings) will be preserved

---

**Previous Version**: 0.4.0
**Next Planned Features**: 
- Export to Excel/CSV
- Custom target allocation per stock
- Historical price charts
- Performance analytics dashboard
