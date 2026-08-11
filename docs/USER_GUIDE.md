# Portfolio Comparison App - User Guide

## Overview
The Portfolio Comparison App is a comprehensive tool for analyzing month-to-month changes in your PPFAS Flexi Cap Fund portfolio holdings. It tracks domestic equities, foreign equities (US stocks), and REITs across multiple months, providing visual insights into quantity changes, price movements, real-time market prices, and portfolio composition with advanced target allocation features.

**Coverage**: January 2025 through July 2026  
**Segments**: Domestic Equity (NSE), Foreign Equity (NASDAQ/NYSE), REITs (NSE)

---

## Getting Started

### Launching the App
```bash
npm run dev:all
```
This starts both:
- **Vite dev server** at http://localhost:5173/ (the web UI)
- **Backend API server** at http://localhost:3001 (real-time price fetching)

Open http://localhost:5173/ in your browser.

---

## Page Layout

The app has three main sections stacked vertically:

1. **Primary Table** — Domestic equity holdings (the main, always-visible table)
2. **Collapsible Segment Cards** — Foreign Equity and REITs (collapsed by default, click to expand)
3. **Chart Modal** — Pop-up chart when you click a stock name (overlay)

---

## Feature Guide

### 1. Year and Month Selection
Located at the top of the page.

- **Year Tabs** (2025 / 2026): Click to filter the available comparison periods for that year.
- **Monthly Progression Buttons**: Click any period button (e.g., "Feb → Mar") to select which two months to compare.
- **Default View**: The app opens to the latest comparison period (currently Feb → Mar 2026).
- The active period button is highlighted in blue with a slight scale effect.

### 2. Show/Hide Columns Toggle
The **"👁️ Hide Details"** / **"👁️ Show All Columns"** button at the top right controls which columns are visible.

**Always-visible columns** (compact view):
- Name of Instrument
- Change Rs
- % of Total
- Low Price
- Current NSE Price
- Target Cash & Target Qty (when target is set)

**Additional columns** (shown when "Show All Columns" is active):
- ISIN
- Previous Month Quantity
- Current Month Quantity
- Quantity Difference
- Change %
- High Price

This toggle applies to **all segments** (domestic, foreign, REITs).

### 3. Price Editing Mode ✏️
Click **"✎ Enable Price Editing"** to enter edit mode (button text changes to **"✓ Edit Mode ON"** with green highlight).

In edit mode, three price columns become editable **across all segments**:

| Column | Editable When | Purpose |
|--------|--------------|---------|
| **High Price** | Stock was **sold** (qty decreased) | Enter the highest price during the period |
| **Low Price** | Stock was **bought** (qty increased) | Enter the lowest price during the period |
| **Current Price** | Always editable | Manually override the real-time/link price |

**How prices work:**
- These prices are used to calculate the **Change Rs** column: `Change Rs = Quantity Difference × Price`
  - For buys: uses **Low** price (conservative estimate)
  - For sells: uses **High** price (conservative estimate)
- Disabled inputs (greyed out) indicate the price type doesn't apply to that stock's direction
- All edited prices are **automatically saved** to `data/portfolio-prices.json` and persist across sessions
- Manual Current Price entries override real-time fetched prices

**Currencies in edit mode:**
- Domestic & REITs: Enter prices in **₹ (INR)**
- Foreign Equity: Enter prices in **$ (USD)**

### 4. Copy to Clipboard 📋
Every stock row has a **copy button** (📋 icon) next to the stock name. Clicking it copies a ready-made prompt to your clipboard for getting the stock's price. The prompt is tailored per segment:

**Domestic stocks:**
```
can you get me the HDFC Bank Limited's lowest share price from March 01, 2026 till March 31, 2026
```

**Foreign stocks:**
```
can you get me GOOGL's lowest share price on NASDAQ/NYSE in USD from March 01, 2026 till March 31, 2026
```

**REITs:**
```
can you get me EMBASSY.NS's lowest share price on NSE from March 01, 2026 till March 31, 2026
```

- For **bought** stocks (qty increased): prompt asks for **lowest** price
- For **sold** stocks (qty decreased): prompt asks for **highest** price
- A green ✓ checkmark appears briefly to confirm the copy

### 5. Domestic Equity Table (Primary)
The main table showing all Indian stock holdings.

#### Columns Reference

| Column | Icon | Description |
|--------|------|-------------|
| **Name of Instrument** | 🏢 | Company name. Click name → opens chart. Click 📋 → copies prompt. |
| **ISIN** | 🔖 | 12-character unique security identifier |
| **Previous Month Qty** | 📊 | Holdings at end of previous month with exact date |
| **Current Month Qty** | 📈 | Holdings at end of current month with exact date |
| **Quantity Difference** | 🔢 | `Current - Previous`. Green = bought, Red = sold |
| **Change %** | 📊 | Percentage change. Sortable (click header). |
| **Change Rs** | 💸 | Value change in ₹ Crores. Sortable (click header). **Primary sorting column.** |
| **% of Total** | 📊 | This stock's invested amount as a percentage of total invested |
| **High Price** | 💰 | Period's highest price (relevant for sold stocks) |
| **Low Price** | 💵 | Period's lowest price (relevant for bought stocks) |
| **Current NSE Price** | 💹 | Live price or Yahoo Finance link. Click to open Yahoo Finance page. |
| **Target Cash** | 🎯 | Proportional allocation of your target investment (only when target set) |
| **Target Qty** | 🎯 | Shares purchasable with Target Cash at Low Price (only when target set) |

#### Sorting
- Click **"Change Rs"** or **"Change %"** column headers to sort
- First click = descending (highest first), second click = ascending
- Default: sorted by Change Rs descending

#### Color Coding
- 🟢 **Green row highlight**: Stock's current market price is below the period's Low price (good buy opportunity)
- 🟢 **Green text with ↑**: Quantity increased (bought)
- 🔴 **Red text with ↓**: Quantity decreased (sold)
- 🔵 **Blue clickable text**: Stock name link or market price link
- 🟡 **Amber columns**: Target allocation data
- 🟣 **Purple/Indigo**: Portfolio allocation percentage

#### Current NSE Price Behavior
- If the backend API successfully fetches a live price → shows **₹1234.56** in rose color (clickable to Yahoo Finance)
- If the API is blocked (corporate proxy/firewall) → shows **ticker name ↗** as a clickable link to Yahoo Finance (e.g., "HDFCBANK ↗")
- In edit mode → shows a text input to manually enter a price
- Manual prices override API prices and are persisted

### 6. Target Allocation Planning 🎯
A powerful feature for proportional portfolio planning.

1. **Set Target Amount**: Enter your total investment budget in the **"🎯 Target Total Invested (Optional)"** input field (in ₹).
2. Two new columns appear in the domestic table:
   - **Target Cash** = `(Stock's Change Rs ÷ Total Invested) × Your Target Amount`
   - **Target Qty** = `Target Cash ÷ Low Price` (rounded to whole numbers, minimum 0)
3. Your target amount is saved and restored automatically across sessions.
4. Delete the value to hide the target columns.

**Note**: Target allocation is only available for domestic holdings (not foreign or REITs).

### 7. Collapsible Segment Cards

Below the domestic table, two collapsible cards appear (when data exists for the selected period):

#### 🌍 Foreign Equity Card (Emerald/Teal header)
- Shows US-listed stocks: Alphabet (GOOGL), Meta (META), Amazon (AMZN), Microsoft (MSFT)
- Currency: **$ (USD)**
- Change values shown in **$M (millions)**
- Yahoo Finance links go to US tickers (no `.NS` suffix)
- Copy prompts include "on NASDAQ/NYSE in USD"
- Header badge shows: `(4 stocks · NASDAQ/NYSE · $)`

#### 🏢 REITs Card (Amber/Orange header)
- Shows: Embassy Office Parks, Brookfield India, Mindspace Business Parks
- Currency: **₹ (INR)**
- Change values shown in **₹ Cr (Crores)**
- Yahoo Finance links go to `.NS` tickers
- Copy prompts include "on NSE"
- Header badge shows: `(3 stocks · NSE · ₹)`

#### Segment Card Features
Each collapsed card header shows at-a-glance info:
- Stock count and exchange name
- Quick badges: "↑ 2 bought", "↓ 1 sold", or "No changes"

Click the header to **expand** → full table with the same columns as domestic:
- Name + Copy button, ISIN, Prev Qty, Curr Qty, Qty Difference, Change %, Change (currency), % of Total, High, Low, Current Exchange Price
- Price editing works in edit mode (same as domestic)
- All prices persisted to the same storage

**Summary Footer** (inside expanded card):
- Total stocks count
- Increased/decreased position counts
- Total Invested, Total Taken Out, Net Cash Invested (in segment's currency)

### 8. Historical Holdings Chart 📈
Click on any **domestic stock name** to open a full-screen chart modal.

- **Line Chart**: Shows quantity trend from Jan 2025 to Mar 2026
- **Bar Chart**: Same data as vertical bars
- **Toggle**: Switch between Line and Bar using buttons at top
- **Summary Panel**: Shows ISIN and current month quantity
- **Close**: Click X button, or click the dark backdrop outside the chart

**Note**: Charts are currently available for domestic stocks only.

### 9. Portfolio Summary Table
At the bottom of the domestic table, a 3-row summary:

| Left Side | Right Side |
|-----------|------------|
| 📊 Total Holdings (count) | 💰 Total Invested (₹ Cr, green) |
| 📈 Increased Positions (count, green) | 🏦 Total Taken Out (₹ Cr, orange) |
| 📉 Decreased Positions (count, red) | 📈 Net Cash Invested (₹ Cr, blue/purple) |

Each segment card also has its own mini summary with the same metrics.

---

## Workflows

### Monthly Review Workflow
1. Select the latest comparison period (e.g., "Feb → Mar")
2. Scan domestic table for green/red rows to see what was bought/sold
3. Click 📋 on each changed stock → paste the prompt into an AI tool → get the price
4. Enable edit mode → enter the prices → see "Change Rs" populate
5. Check the summary at bottom for total invested/taken out
6. Expand Foreign Equity and REITs cards to review those segments
7. Repeat the copy-prompt-and-enter-price workflow for each segment

### Target Allocation Workflow (Domestic Only)
1. Enter your investment budget in the "Target Total Invested" field
2. Review "Target Cash" column for proportional allocations
3. "Target Qty" shows how many shares at the period's Low price
4. Use this to plan your SIP/lumpsum purchases proportionally

### Quick Comparison Workflow
1. Toggle "Hide Details" for a compact view
2. Focus on "Change Rs", "Low Price", and "Current NSE Price" columns
3. Stocks highlighted green → current market price is below the period's low (potential buy signal)

---

## Data Sources & Storage

| Data | Source | Storage |
|------|--------|---------|
| Monthly quantities | Extracted from PPFAS monthly `.xls/.xlsx` reports | Hardcoded in `PortfolioComparison.tsx` |
| High/Low prices | Manually entered by user | `data/portfolio-prices.json` |
| Market prices (NSE) | Yahoo Finance API via backend | `data/market-prices.json` |
| Market price overrides | Manually entered by user | Browser + `data/market-prices.json` |
| Target total invested | Manually entered by user | `data/target-total-invested.json` |

**File locations:**
- Source files in `0_PPFAS_Holdings/` directory
- Persistent data in `data/` directory
- All user inputs auto-save instantly

---

## Supported Stocks

### Domestic Equity (35 stocks as of Mar 2026)
HDFC Bank, Power Grid, Coal India, ICICI Bank, ITC, Bajaj Holdings, Kotak Mahindra Bank, M&M, HCL Tech, Axis Bank, Bharti Airtel, Maruti Suzuki, Infosys, TCS, Dr. Reddy's, Zydus Lifesciences, Cipla, Zydus Wellness, IEX, EID Parry, Balkrishna Industries, Narayana Hrudayalaya, Great Eastern Shipping, CDSL, CMS Info System, ICRA, Maharashtra Scooters, Indus Towers, CIE Automotive, Swaraj Engines, Nesco, Indraprastha Gas, Mahanagar Gas

### Foreign Equity (4 stocks)
Alphabet Inc (GOOGL), Meta Platforms (META), Amazon.com (AMZN), Microsoft Corp (MSFT)

### REITs (3 units)
Embassy Office Parks REIT, Brookfield India Real Estate Trust, Mindspace Business Parks REIT

---

## Troubleshooting

| Issue | Solution |
|-------|----------|
| "Current NSE Price" shows ticker link instead of price | Normal when Yahoo Finance API is blocked (corporate proxy). Click the link to view on Yahoo Finance. Enter manually in edit mode. |
| Prices not auto-refreshing | Backend server must be running (`npm run dev:all`). Check terminal for errors. |
| Data missing for a period | Segment data only available for periods where both months have data loaded |
| Chart not showing new month | Ensure `prepareChartData` arrays include the new month |
| Segment cards don't appear | Cards only show for periods where both prev/curr month data exists in that segment |
| Edit mode changes not saving | Check browser console for errors. Ensure `data/` directory exists and is writable. |

---

## Keyboard / UI Shortcuts

| Action | How |
|--------|-----|
| Copy price prompt | Click 📋 next to any stock name |
| View stock chart | Click stock name text |
| Open Yahoo Finance | Click the price/ticker link in "Current Price" column |
| Toggle columns | Click "👁️ Hide Details" / "Show All Columns" |
| Toggle edit mode | Click "✎ Enable Price Editing" |
| Expand segment | Click the colored segment header bar |
| Close chart | Click X or click outside the chart |
| Sort table | Click "Change Rs" or "Change %" headers |

---

## Version Information

**Current Version**: 0.8.0  
**Release Date**: August 11, 2026

### What's New in v0.8.0

**📊 July 2026 Data Integration:**
- ✅ Added monthly comparisons from April 2026 up to July 2026 across all segments.
- ✅ Automated update scripts for integrating the latest monthly Excel reports easily.

### What's New in v0.7.0

**📊 March 2026 Data Integration:**
- ✅ Added Feb 2026 → Mar 2026 comparison for domestic equities
- ✅ 2 new domestic stocks: Indraprastha Gas (IGL) and Mahanagar Gas (MGL)
- ✅ Fixed missing IGL/MGL quantities in Feb 2026 data (were present in report but not loaded)

**🌍 Multi-Segment Support:**
- ✅ Added Foreign Equity segment (Alphabet, Meta, Amazon, Microsoft) with $ currency
- ✅ Added REITs segment (Embassy, Brookfield, Mindspace) with ₹ currency
- ✅ Collapsible cards with expand/collapse, collapsed by default
- ✅ Full column parity with domestic table (all 11 columns)
- ✅ Price editing support for all segments
- ✅ Per-exchange copy prompts (NASDAQ/NYSE in USD, NSE)
- ✅ Currency-aware formatting ($M for foreign, ₹Cr for domestic/REITs)
- ✅ Per-segment summary footer (invested/taken out/net)

**💹 Current Price Fallback:**
- ✅ When Yahoo Finance API is blocked, shows clickable ticker link (e.g., "HDFCBANK ↗") instead of blank "-"
- ✅ Clicking the link opens Yahoo Finance page for the stock
- ✅ Manual price entry still available in edit mode

### Previous Versions

**v0.6.0** (Mar 17, 2026):
- Data persistence via backend JSON files
- Feb 2026 data integration
- Fixed Kotak Mahindra Bank ISIN issue
- Auto-load newest comparison period

**v0.5.0**:
- Real-time NSE price fetching
- Price editing mode
- Target allocation planning
- Historical holdings charts

**Previous Versions**:

- **v0.5.0**: Major feature release; live NSE integration, portfolio analysis target planner, dynamic routing
- **v0.4.0**: Copy-to-clipboard, column visibility toggle, improved table formatting
- **v0.3.1**: Enhanced UI with vibrant colors, gradients, and emoji icons
- **v0.3.0**: Added persistent storage for High/Low prices using localStorage
- **v0.2.0**: Added December 2025 data, fixed historical chart display
- **v0.1.0**: Initial release with Jan-Nov 2025 data

---

## Need Help?

**Common Issues & Solutions**:

- **Chart not showing?**: Click the stock name (the blue underlined text)
- **Prices not calculating?**: Ensure you've entered prices in edit mode and they're saved
- **Sorting not working?**: Only Change Rs and Change % columns are sortable - click those headers
- **Modal won't close?**: Click the X button or click outside the white modal box
- **Real-time prices not updating?**: Check your internet connection and click "Refresh NSE Prices"
- **Yahoo Finance link not working?**: Ensure popup blockers aren't blocking the new tab
- **Target columns not showing?**: Enter a value in the "Target Total Invested" input field
- **Target Qty showing 0?**: This means the calculated quantity is less than 1 share at the Low price
- **% of Total showing "-"?**: This stock wasn't invested in during the current period (changeRs ≤ 0)

---

*This user guide covers all features available in Portfolio Comparison App v0.8.0*
*Last Updated: August 11, 2026*
