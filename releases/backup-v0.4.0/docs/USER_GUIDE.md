# Portfolio Comparison App - User Guide

## Overview
The Portfolio Comparison App is a powerful tool for analyzing month-to-month changes in your investment portfolio holdings. It provides visual insights into quantity changes, price movements, and portfolio composition from January 2025 through December 2025.

---

## Key Features

### 1. **Month-to-Month Comparison**
- **Select Period**: Click on any period button to select which two months you want to compare
- **Available Comparisons**: Jan→Feb, Feb→Mar, Mar→Apr, Apr→May, May→Jun, Jun→Jul, Jul→Aug, Aug→Sep, Sep→Oct, Oct→Nov, Nov→Dec
- The comparison shows changes in holdings between the selected months
- The active period button is highlighted in blue

### 2. **Interactive Data Table**
The main table displays comprehensive information for each stock holding:

| Column | Description |
|--------|-------------|
| **Name of Instrument** | Company name (click to view historical chart, 📋 copy icon to copy name) |
| **ISIN** | Unique identifier for each security |
| **Previous Month Qty** | Holdings quantity at end of previous month |
| **Current Month Qty** | Holdings quantity at end of current month |
| **Change in Qty** | Difference in quantity (green ↑ = increase, red ↓ = decrease) |
| **High Price** | Highest price during the period (for stocks that were bought) |
| **Low Price** | Lowest price during the period (for stocks that were sold) |
| **Change Rs** | Estimated value change in Crores (₹ Cr) |
| **Change %** | Percentage change in holdings |

**Copy Stock Names**: Click the small copy icon (📋) next to any stock name to copy it to your clipboard for easy research.

**Column Visibility**: Use the "Hide Details" / "Show All Columns" button to toggle visibility of optional columns (ISIN, Previous/Current Qty, Quantity Difference). High/Low prices, Change Rs, and Change % are always visible.

### 3. **Sorting Capabilities**
- Click on any column header with the ↕️ icon to sort data
- First click sorts in descending order, second click sorts in ascending order
- Sortable columns: Previous Month Qty, Current Month Qty, Quantity Difference, High Price, Low Price, Change Rs, Change %

### 4. **Historical Holdings Chart** 📊
Click on any stock name to view detailed historical data:

- **Line Chart**: Shows trends in holdings quantity over time (Jan-Dec 2025)
- **Bar Chart**: Displays holdings as vertical bars for easy comparison
- **Toggle Views**: Switch between Line and Bar chart using buttons at the top
- **Summary Panel**: Shows ISIN and current month quantity
- **Close**: Click the X button or click outside the chart to close

### 5. **Price Editing Mode** ✎
Enable price editing to track high and low prices for stocks where quantities changed:

1. Click **"Enable Price Editing"** button (turns green when active)
2. Enter prices in the **High Price** column for stocks you bought
3. Enter prices in the **Low Price** column for stocks you sold
4. Prices are automatically saved and used to calculate **Change Rs**
5. Click the button again to exit edit mode

**Note**: 
- High prices are used for quantity increases (buying)
- Low prices are used for quantity decreases (selling)
- Leave prices blank if not applicable
- **Prices are automatically saved** and will be restored when you reopen the app

### 6. **Portfolio Summary Cards**
At the bottom of the page, view quick statistics:
- **Total Holdings**: Number of different stocks in the portfolio
- **Increased Positions**: Count of stocks with quantity increases
- **Decreased Positions**: Count of stocks with quantity decreases

---

## How to Use

### Basic Workflow:
1. **Select Comparison Period**: Click the period button for the months you want to compare
2. **Review Changes**: Scan the table to see which holdings increased or decreased
3. **Sort Data**: Click column headers to sort by different metrics
4. **View Trends**: Click stock names to see historical holdings charts
5. **Track Prices**: Enable edit mode to enter high/low prices for value calculations

### Understanding Color Coding:
- 🟢 **Green** text with ↑ arrow = Increase in holdings
- 🔴 **Red** text with ↓ arrow = Decrease in holdings


### Chart Interpretation:
- **Steep increases**: Significant buying activity
- **Gradual growth**: Regular accumulation
- **Flat lines**: No change in position
- **Decreases**: Selling or reduction in holdings

---

## Tips & Best Practices

1. **Regular Updates**: Update high/low prices when reviewing each month's changes
2. **Focus on Change %**: The percentage change column helps identify significant position adjustments
3. **Use Charts**: Historical charts help spot trends and patterns in specific holdings
4. **Compare Periods**: Look at multiple month pairs to understand portfolio evolution
5. **Monitor New Entries**: Watch for stocks that appear only in the current month (new purchases)
6. **Track Exits**: Notice stocks that have zero current quantity (positions closed)

---

## Data Displayed

The app shows portfolio holdings for these months:
- **January 2025** through **December 2025**
- Each month's data represents holdings as of month-end
- All quantity values are absolute share counts
- Values in Crores (Cr) = ₹10,000,000

---

## Version Information

**Current Version**: 0.4.0

**What's New in v0.4.0**:
- ✅ Added copy-to-clipboard button for stock names (click to copy for research)
- ✅ Column visibility toggle with "Hide Details" / "Show All Columns" button
- ✅ High and Low price columns now always visible by default
- ✅ Table borders for improved readability
- ✅ Full-row hover highlighting for easier data tracking
- ✅ Fixed negative sign display for sold stocks in Change Rs and Quantity Difference
- ✅ Improved table sorting functionality

**Previous Versions**:
- **v0.3.1**: Enhanced UI with vibrant colors, gradients, and emoji icons
- **v0.3.0**: Added persistent storage for High/Low prices using localStorage
- **v0.2.0**: Added December 2025 data, fixed historical chart display
- **v0.1.0**: Initial release with Jan-Nov 2025 data

---

## Need Help?

- **Chart not showing?**: Click the stock name (the blue underlined text)
- **Prices not calculating?**: Ensure you've entered prices in edit mode and they're saved
- **Sorting not working?**: Click the column header text with the ↕️ icon
- **Modal won't close?**: Click the X button or click outside the white modal box

---

*This user guide covers all features available in Portfolio Comparison App v0.4.0*
