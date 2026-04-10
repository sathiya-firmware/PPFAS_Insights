# Portfolio Comparison App

A React-based web application for analyzing month-to-month changes in investment portfolio holdings with interactive charts and data visualization.

## Version
Current Version: **0.5.0** (Updated: Feb 12, 2026)

## Latest Updates (v0.5.0)

### ✨ New Features
1. **Fixed Chart Modal** - Restored modal functionality with proper rendering and X icon closure
2. **Horizontal Chart Scrolling** - Added X-axis only scrolling for charts with 13+ months of data
3. **Smart Copy Button** - Enhanced clipboard feature:
   - Copies formatted message: "can you get me the [Stock]'s [lowest/highest] share price from [Month 01] till [Month end]"
   - Automatically detects quantity changes and uses "lowest" for increases, "highest" for decreases
   - Date range dynamically updates based on selected comparison tab

4. **Conditional Field Editing** - Edit mode now intelligently enables/disables fields:
   - **Quantity Increased** → Only "Low" price field editable (greyed out "High")
   - **Quantity Decreased** → Only "High" price field editable (greyed out "Low")
   - **Quantity Unchanged** → Both fields disabled with reduced opacity

5. **Cash Flow Summary Table** - New tabular summary section showing:
   - 📊 Total Holdings count
   - 📈 Increased Positions count
   - 📉 Decreased Positions count
   - 💰 Total Cash Invested (sum of positive Change Rs)
   - 🏦 Total Cash Taken Out (sum of negative Change Rs as positive)
   - 📈 Net Cash Invested (algebraic sum, color-coded)

6. **Improved Spacing & Layout** - Added proper margins, padding, and table borders for better visual clarity

### 🐛 Bug Fixes
- Fixed modal not opening when clicking stock names
- Removed unwanted vertical scrollbars from modal
- Fixed optional chaining issues in modal conditional rendering
- Improved table cell alignment and padding consistency

## Quick Start

### Installation
```bash
npm install
```

### Development
```bash
npm run dev
```
Access the app at `http://localhost:5173/`

### Build for Production
```bash
npm run build
```

### Restore from Source Backup (Using on Another PC)

To set up the project on a different computer using the source backup:

1. **Extract the source backup zip file** (e.g., `portfolio-comparison-v0.5.0-source-*.zip`)
2. **Navigate to the extracted folder** in your terminal
3. **Install dependencies**:
   ```bash
   npm install
   ```
4. **Start development**:
   ```bash
   npm run dev
   ```

**Note**: The releases folder contains two types of zip files:
- **Production builds** (e.g., `Portfolio-Comparison-App-v*.zip`) - Compiled files for deployment only
- **Source backups** (e.g., `portfolio-comparison-v*-source-*.zip`) - Complete source code for development

## Features Overview

### Portfolio Analysis
- **Month-to-Month Comparison** - Select any two consecutive months to compare portfolio changes
- **Year-Based Filtering** - Toggle between 2025 and 2026 year tabs with dynamic month progressions
- **Position Tracking** - See quantity changes, price movements, and cash flow for each stock

### Interactive Charts
- **Line and Bar Charts** - Toggle between chart types for quantity visualization
- **Horizontal Scrolling** - Scroll through all months (Jan25-Jan26) smoothly
- **Responsive Design** - Works on desktop, tablet, and mobile

### Data Management
- **Price Editing** - Edit High/Low prices with smart field validation based on quantity direction
- **Data Persistence** - Prices are saved to browser storage automatically
- **Copy to Clipboard** - Smart copy feature with contextual information

### Visual Summary
- **Holdings Overview** - Count of total, increased, and decreased positions
- **Cash Flow Analysis** - Track capital deployed and withdrawn from the portfolio
- **Color-Coded Metrics** - Green for investments, orange for withdrawals, blue/purple for net

## Project Structure

```
.
├── src/
│   ├── components/
│       └── PortfolioComparison.tsx  (Main app component)
│   ├── utils/
│       └── storage.ts               (Persistent storage utility)
│   ├── main.tsx                     (Entry point)
│   └── style.css                    (Global styles)
├── releases/                        (Backups and builds)
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── tailwind.config.js
```

## Technology Stack
- **React 18.2** - UI framework
- **TypeScript 5.3** - Type safety
- **Vite 7.3** - Build tool
- **Tailwind CSS 4.1** - Styling
- **Recharts 2.10** - Chart visualization
- **Lucide React** - Icons
├── src/
│   ├── components/
│   │   └── PortfolioComparison.tsx    # Main app component
│   ├── main.tsx                        # App entry point
│   └── style.css                       # Global styles
├── docs/
│   ├── USER_GUIDE.md                   # User documentation
│   └── Screenshot.png                  # App screenshot
├── backups/                            # Backup files
├── releases/                           # Version releases (ZIP files)
├── data/                               # Excel portfolio data files
├── scripts/                            # Python utility scripts
├── index.html                          # HTML template
├── package.json                        # Dependencies
├── vite.config.ts                      # Vite configuration
├── tailwind.config.js                  # Tailwind CSS config
└── postcss.config.js                   # PostCSS config
```

## Features

- 📊 Month-to-month portfolio comparison (Jan-Dec 2025)
- 📈 Interactive historical charts (Line & Bar)
- 🎯 Sortable data columns
- ✏️ Editable price tracking with persistent storage
- 💰 Automatic value change calculations
- 📋 Copy-to-clipboard for stock names
- 👁️ Column visibility toggle (Hide Details / Show All)
- 🎨 Table borders and row hover highlighting
- 📱 Responsive design

## Documentation

See [USER_GUIDE.md](docs/USER_GUIDE.md) for detailed usage instructions.

## Technology Stack

- **Frontend**: React 18, TypeScript
- **Styling**: Tailwind CSS 4
- **Charts**: Recharts
- **Icons**: Lucide React
- **Build Tool**: Vite 7
- **Dev Server**: Vite

## Release History

- **v0.4.0** - Added copy button for stock names, column visibility toggle, table borders, row hover highlighting
- **v0.3.1** - Enhanced UI with colorful design, emojis, and gradients; Nov-Dec default view
- **v0.3.0** - Added persistent storage for High/Low prices using localStorage
- **v0.2.0** - Chart functionality fixed, December 2025 data added
- **v0.1.0** - Initial release with Jan-Nov 2025 data

## License

Private use only.
