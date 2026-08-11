# Monthly Update Guide

This guide explains how to add a new month's portfolio data to the Portfolio Comparison App. All data is configured within `src/components/PortfolioComparison.tsx`.

There are two ways to update the app. You can use the automated Node script (recommended) or update manually.

## Method 1: Automated Script (Recommended)
1. Download the latest `.xlsx` or `.xls` file from PPFAS and place it in the `0_PPFAS_Holdings/` folder.
2. Extract the new month's quantities using Python (e.g. `python -c "import pandas as pd..."`) or `parse_xls.py` for the new Excel.
3. Create a new JS script (e.g., `update_august.cjs`) based on the existing `update_july.cjs`.
4. Replace the quantities in the JS script and update regex string dates to match the new month.
5. Run `node update_august.cjs` to automatically inject the new data into `PortfolioComparison.tsx`.

## Method 2: Manual Update

Follow these steps sequentially when a new month ends (e.g., adding **August 2026**):

---

## Step 1: Obtain & Extract Holdings Data
Get the PPFAS monthly portfolio report (`.xls` or `.xlsx` file from PPFAS website) and extract data using the Python parsing script in `0_PPFAS_Holdings/`. You need **ISIN** and **Quantity** for each stock across all segments.

**Segments to extract:**
| Segment | Row Range (typical) | ISIN Format |
|---------|---------------------|-------------|
| Domestic Listed | Rows 6-38 (HDFC Bank → last domestic stock) | `INExxxxxxxxxx` |
| Arbitrage | After "Arbitrage" header (skip for now) | — |
| REITs | After "(b) Reits" header | `INExxxxxxxxxx` |
| Foreign Equity | After "Foreign Investments" header | `USxxxxxxxxxx` |

**Parsing example (Python):**
```python
import openpyxl
wb = openpyxl.load_workbook('PPFCF_...April_30_2026.xlsx', data_only=True)
ws = wb.active
for i, row in enumerate(ws.iter_rows(min_row=7, max_row=50, values_only=True)):
    name, isin, industry, qty = row[1], row[2], row[3], row[4]
    if isin and qty:
        print(f'"{isin}": {qty},  // {name}')
```

---

## Step 2: Add Domestic Month Quantities
Locate the `monthlyQuantities` object and add a new property block:
```javascript
mar_2026: {
  "INE040A01034": 140247203,
  // ... all domestic ISINs
},
apr_2026: {
  "INE040A01034": 145000000,
  // ... all domestic ISINs
}
```

---

## Step 3: Add Foreign Equity Month Quantities
Locate `foreignMonthlyQuantities` and add the new month:
```javascript
apr_2026: {
  "US02079K3059": 1889757,  // Alphabet
  "US30303M1027": 591056,   // Meta
  "US0231351067": 1382258,  // Amazon
  "US5949181045": 733019    // Microsoft
}
```

---

## Step 4: Add REIT Month Quantities
Locate `reitMonthlyQuantities` and add the new month:
```javascript
apr_2026: {
  "INE041025011": 82000000,  // Embassy
  "INE0FDU25010": 45000000,  // Brookfield
  "INE0CCU25019": 870684     // Mindspace
}
```

---

## Step 5: Check for New Stocks
If there are ISINs in the new month that don't exist in previous months:

1. **`stockMaster`** (domestic) / **`foreignStockMaster`** / **`reitStockMaster`**: Add stock name + ISIN
2. **`stockTickerMap`** (in component): Add ISIN -> Yahoo Finance ticker mapping
3. **`server.js` stockTickerMap**: Add same ISIN -> ticker mapping for API

Note: Do not add hardcoded default market prices. The app now shows live API price when available, otherwise it shows a ticker link fallback.

---

## Step 6: Add Comparison Period
Locate `comparisons` array and add the new entry:
```javascript
{ value: 'mar-apr-2026', label: 'Mar → Apr', prev: 'mar_2026', curr: 'apr_2026', year: 2026 }
```

---

## Step 7: Add Month End Date
Locate `monthEndDates` and add:
```javascript
apr_2026: '30, 2026'
```

---

## Step 8: Update Copy Button Month Map
Locate `monthMap` inside `copyToClipboard` function AND inside the segment card's `copySegmentPrompt`:
```javascript
apr_2026: 'April'
```

---

## Step 9: Update Chart Data Array
Locate `prepareChartData` and add to both arrays:
```javascript
const months = [..., 'mar_2026', 'apr_2026'];
const monthLabels = [..., 'Mar26', 'Apr26'];
```

---

## Step 10: Update Default Comparison
Optionally update the default selected comparison to the new month:
```javascript
const [selectedComparison, setSelectedComparison] = useState('may-jun-2026');
```

---

## Step 11: Fetch Intraday Low/High Prices (Agent-Automated)
> **This step is performed automatically by the coding agent** as part of the monthly update process.

After completing Steps 1–10 and verifying the app loads the new month's data:

### Agent instructions:
1. **Identify changed stocks**: From the new month's domestic data, find all stocks where `qtyDiff ≠ 0`:
   - **BUY stocks** (qty increased) → search for **lowest intraday price** during the month
   - **SELL stocks** (qty decreased) → search for **highest intraday price** during the month
   - Skip stocks with zero quantity change.

2. **Web-search each stock**: Search for `"<Stock Name> NSE lowest/highest intraday share price <Month> <Year>"` and extract the price from the search results.

3. **Write prices to `data/portfolio-prices.json`**: Add/update the comparison key (e.g., `"may-jun-2026"`) with each stock's ISIN and its `low` or `high` value:
   ```json
   "may-jun-2026": {
     "INE154A01025": { "low": 277.15 },
     "INE585B01010": { "high": 14201 }
   }
   ```

4. **Verify**: Refresh the app and confirm the "Change Rs" and "% of Total" columns populate correctly.

### Manual fallback (optional):
If the agent cannot fetch prices, the user can:
1. Click the 📋 copy icon next to "🏢 Name of Instrument" in the table header.
2. Paste the copied prompt into an AI agent (Gemini, ChatGPT, etc.) to get all prices.
3. Enter them manually via the app's Edit Mode.

---

## Step 12: Verify
Start the app with `npm run dev:all` and verify:
- [ ] New comparison tab appears under correct year
- [ ] Domestic table shows correct quantities and diffs
- [ ] Foreign Equity card shows data when expanded
- [ ] REITs card shows data when expanded
- [ ] Copy (📋) buttons produce correct prompts with new month name
- [ ] Consolidated copy icon copies all buy/sell stocks in one prompt
- [ ] Charts include the new month
- [ ] Price editing works for all segments
- [ ] Change Rs column shows values for stocks with prices
- [ ] No console errors

---

## Quick Reference: File Locations

| What | Where |
|------|-------|
| All UI + data | `src/components/PortfolioComparison.tsx` |
| Backend API | `server.js` |
| Price data (persisted) | `data/portfolio-prices.json` |
| Market prices (persisted) | `data/market-prices.json` |
| Source Excel files | `0_PPFAS_Holdings/` |
