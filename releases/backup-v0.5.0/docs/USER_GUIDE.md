# Portfolio Comparison App - User Guide

## Overview
The Portfolio Comparison App is a powerful tool for analyzing month-to-month changes in your investment portfolio holdings. It provides visual insights into quantity changes, price movements, real-time market prices, and portfolio composition with advanced target allocation features. Coverage spans from January 2025 through January 2026.

---

## Key Features

### 1. **Year and Month Selection**
- **Select Year**: Choose between 2025 and 2026 using the year tabs
- **Select Period**: Click on any period button to select which two months you want to compare
- **Default View**: App opens to Dec 2025 vs Jan 2026 comparison
- **Available Comparisons**: All month-to-month progressions for the selected year
- The active period button is highlighted in blue

### 2. **Real-Time Market Prices** 🔄
- **Live NSE Prices**: Fetches current market prices from Yahoo Finance in real-time
- **Auto-Refresh**: Prices update automatically every 60 seconds
- **Manual Refresh**: Click "🔄 Refresh NSE Prices" button to update prices on demand
- **Yahoo Finance Links**: Click on any Current NSE Price to open the stock's Yahoo Finance page
- **Visual Feedback**: Button shows "⟳ Updating..." while fetching prices
- **Persistent Cache**: Prices are saved locally and restored on app reload

### 3. **Interactive Data Table**
The main table displays comprehensive information for each stock holding:

| Column | Description | Visibility |
|--------|-------------|------------|
| **Name of Instrument** | Company name (click to view chart, 📋 to copy) | Always visible |
| **ISIN** | Unique identifier for each security | Hide Details mode only |
| **Previous Month Qty** | Holdings quantity at end of previous month | Hide Details mode only |
| **Current Month Qty** | Holdings quantity at end of current month | Hide Details mode only |
| **Quantity Difference** | Difference in quantity (green ↑/red ↓) | Hide Details mode only |
| **Change %** | Percentage change in holdings | Hide Details mode only |
| **Change Rs** | Estimated value change in Crores (₹ Cr) | Always visible |
| **% of Total** | Stock's percentage of total invested cash | Always visible |
| **High Price** | Highest price during period (for bought stocks) | Hide Details mode only |
| **Low Price** | Lowest price during period (for sold stocks) | Always visible |
| **Current NSE Price** | Live market price from NSE (clickable link) | Always visible |
| **Target Cash** | Allocated cash for this stock based on target | Shows when target set |
| **Target Qty** | Calculated quantity based on Target Cash ÷ Low Price | Shows when target set |

**Copy Stock Names**: Click the copy icon (📋) next to any stock name to copy it to your clipboard.

**Column Visibility**: Use the "👁️ Hide Details" / "👁️ Show All Columns" button to toggle optional columns. Core columns (Name, Change Rs, % of Total, Low, Current NSE Price, Target columns) remain always visible.

### 4. **Target Allocation Planning** 🎯
A powerful feature for portfolio planning and allocation:

1. **Set Target Amount**: Enter your target total investment amount in the "🎯 Target Total Invested" input field
2. **Target Cash**: App automatically calculates proportional allocation for each stock based on current investment distribution
3. **Target Qty**: Shows how many shares you can buy with Target Cash at the Jan 2026 Low price (rounded, minimum 0)
4. **Persistent Storage**: Your target amount is saved and restored automatically
5. **Hide When Empty**: Target columns only appear when you enter a target amount

**Calculation Logic**:
- `Target Cash = (Stock's Change Rs ÷ Total Invested) × Target Total Invested`
- `Target Qty = Target Cash ÷ Jan 2026 Low Price` (rounded to whole numbers)
- Quantities below 1 are shown as 0

**Use Cases**:
- Plan future investments with a specific budget
- See proportional allocation across portfolio
- Calculate exact share quantities at target prices

### 5. **Portfolio Allocation Analysis** 📊
The **% of Total** column shows each stock's weight in your portfolio:
- Displays percentage of total invested cash allocated to each stock
- Helps identify concentration risks or opportunities
- Shows "-" for stocks not invested in current period
- Rounded to whole percentages for easy reading

### 6. **Smart Sorting** 
- **Sortable Columns**: Only "Change Rs" and "Change %" support sorting (click header to sort)
- **Default Sort**: Data sorted by Change Rs in descending order (highest investments first)
- **Toggle Direction**: First click = descending, second click = ascending
- Other columns do not have sort functionality to reduce clutter
### 7. **Historical Holdings Chart** 📊
Click on any stock name to view detailed historical data:

- **Line Chart**: Shows trends in holdings quantity over time (Jan 2025 - Jan 2026)
- **Bar Chart**: Displays holdings as vertical bars for easy comparison
- **Toggle Views**: Switch between Line and Bar chart using buttons at the top
- **Summary Panel**: Shows ISIN and current month quantity
- **Close**: Click the X button or click outside the chart to close

### 8. **Price Editing Mode** ✎
Enable price editing to track high and low prices for stocks where quantities changed:

1. Click **"✎ Enable Price Editing"** button (changes to "✓ Edit Mode ON" when active)
2. Enter prices in the **High Price** column for stocks you bought
3. Enter prices in the **Low Price** column for stocks you sold
4. Enter **Current NSE Price** manually if needed (overrides real-time prices)
5. Prices are automatically saved and used to calculate **Change Rs**
6. Click the button again to exit edit mode

**Note**: 
- High prices are used for quantity increases (buying)
- Low prices are used for quantity decreases (selling)
- Leave prices blank if not applicable
- **All prices are automatically saved** and restored when you reopen the app
- Manual NSE price entries override real-time fetched prices

### 9. **Portfolio Summary**
At the bottom of the page, view quick statistics:

| Metric | Description |
|--------|-------------|
| **Total Holdings** | Number of different stocks in the portfolio |
| **Increased Positions** | Count of stocks with quantity increases |
| **Decreased Positions** | Count of stocks with quantity decreases |
| **Total Invested** | Total cash invested in new purchases (only positive changes) |
| **Total Taken Out** | Total cash received from sales (only negative changes) |
| **Net Cash Invested** | Net of invested minus taken out (blue if positive, purple if negative) |

---

## How to Use

### Basic Workflow:
1. **Select Year**: Choose 2025 or 2026 from the year tabs (defaults to 2026)
2. **Select Comparison Period**: Click the period button for the months you want to compare (defaults to Dec 2025 vs Jan 2026)
3. **Review Live Prices**: Check real-time NSE prices (auto-refreshing every minute)
4. **Review Changes**: Scan the table to see which holdings increased or decreased
5. **Analyze Allocation**: Use "% of Total" column to understand portfolio concentration
6. **Sort Data**: Click "Change Rs" or "Change %" headers to sort by different metrics
7. **View Trends**: Click stock names to see historical holdings charts
8. **Track Prices**: Enable edit mode to enter or adjust high/low prices for value calculations
9. **Plan Targets**: Enter a target total investment to see allocation recommendations

### Target Allocation Workflow:
1. **Enter Target Amount**: Type your desired total investment in the "Target Total Invested" field
2. **Review Allocations**: See proportional Target Cash for each stock
3. **Check Quantities**: Target Qty shows how many shares at Jan 2026 Low price
4. **Adjust Portfolio**: Use this data to make informed buying decisions
5. **Clear Target**: Delete the value to hide target columns

### Understanding Color Coding:
- 🟢 **Green** text with ↑ arrow = Increase in holdings
- 🔴 **Red** text with ↓ arrow = Decrease in holdings
- 🔵 **Blue** text = Clickable stock name or market price link
- 🟡 **Amber/Orange** = Target allocation columns
- 🟣 **Purple/Indigo** = Portfolio allocation percentage

### Chart Interpretation:
- **Steep increases**: Significant buying activity
- **Gradual growth**: Regular accumulation
- **Flat lines**: No change in position
- **Decreases**: Selling or reduction in holdings

---

## Tips & Best Practices

1. **Monitor Real-Time Prices**: Keep an eye on live NSE prices to make informed decisions
2. **Use Yahoo Finance Links**: Click prices to research stocks directly on Yahoo Finance
3. **Regular Updates**: Update high/low prices when reviewing each month's changes
4. **Focus on Allocation**: Use "% of Total" to identify over-concentrated positions
5. **Plan with Targets**: Use Target Allocation feature to plan future investments proportionally
6. **Use Charts**: Historical charts help spot trends and patterns in specific holdings
7. **Compare Periods**: Look at multiple month pairs to understand portfolio evolution
8. **Monitor New Entries**: Watch for stocks that appear only in the current month (new purchases)
9. **Track Exits**: Notice stocks that have zero current quantity (positions closed)
10. **Review Jan 2026 Low**: Always visible to help identify good buying opportunities
11. **Check Net Cash Flow**: Use the summary table to understand overall portfolio changes

---

## Data Displayed

The app shows portfolio holdings for these periods:
- **Years**: 2025 and 2026
- **Months**: January 2025 through January 2026
- Each month's data represents holdings as of month-end
- All quantity values are absolute share counts
- Values in Crores (Cr) = ₹10,000,000
- Real-time prices fetched from Yahoo Finance NSE data
- Prices cached locally with 1-minute refresh interval

---

## Version Information

**Current Version**: 0.5.0  
**Release Date**: February 12, 2026

**What's New in v0.5.0** - Major Feature Release:

**🔴 Real-Time Market Integration**:
- ✅ Real-time NSE price fetching from Yahoo Finance API
- ✅ Auto-refresh market prices every 60 seconds
- ✅ Manual refresh button for on-demand price updates
- ✅ Clickable Yahoo Finance links on Current NSE Price column
- ✅ Visual feedback during price updates
- ✅ Persistent caching of market prices with 1-minute refresh

**🎯 Target Allocation Planning**:
- ✅ Target Total Invested input field with persistent storage
- ✅ Automatic Target Cash calculation based on current allocation proportions
- ✅ Target Qty calculation (Target Cash ÷ Jan 2026 Low Price)
- ✅ Rounded quantities with minimum threshold (< 1 shown as 0)
- ✅ Conditional display (columns only show when target is set)

**📊 Portfolio Analysis Enhancements**:
- ✅ New "% of Total" column showing each stock's portfolio weight
- ✅ Rounded percentage display for easy reading
- ✅ Helps identify concentration risks and opportunities

**🎨 UI/UX Improvements**:
- ✅ Extended coverage to 2026 (Jan 2025 - Jan 2026)
- ✅ Default landing page set to Dec 2025 vs Jan 2026
- ✅ Year selection tabs (2025 / 2026)
- ✅ Column reordering: Change Rs → % of Total → High → Low → NSE Price → Target columns
- ✅ Jan 2026 Low price always visible (even in Hide Details mode)
- ✅ Streamlined sorting (only Change Rs and Change % sortable)
- ✅ All column headers center-aligned for consistency
- ✅ Target Qty column center-aligned for better visibility

**💾 Data Persistence**:
- ✅ Target total invested saved to local storage
- ✅ Market prices cached with automatic restoration
- ✅ All user-entered data persists across sessions

**Previous Versions**:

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

*This user guide covers all features available in Portfolio Comparison App v0.5.0*
*Last Updated: February 12, 2026*
