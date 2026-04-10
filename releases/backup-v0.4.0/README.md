# Portfolio Comparison App

A React-based web application for analyzing month-to-month changes in investment portfolio holdings with interactive charts and data visualization.

## Version
Current Version: **0.4.0**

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

## Project Structure

```
.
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
