const xlsx = require('xlsx');

// Load the file using ABSOLUTE PATH
const workbook = xlsx.readFile('c:/Users/SESA756708/OneDrive - Schneider Electric/SATHIYA/1_INVESTMENT/6_PPFAS/TSX_Run/0_PPFAS_Holdings/PPFCF_PPFAS_Monthly_Portfolio_Report_February_28_2026.xls');
const sheetName = workbook.SheetNames[0];
const worksheet = workbook.Sheets[sheetName];

// Convert the sheet to JSON
const data = xlsx.utils.sheet_to_json(worksheet, { header: 1 });

const febHoldings = {};

for (const row of data) {
    if (!row || row.length === 0) continue;
    
    let isin = null;
    let qty = null;

    for (let i = 0; i < row.length; i++) {
        const cell = row[i]?.toString().trim();
        if (cell && cell.match(/^IN[A-Z0-9]{10}$/)) {
            isin = cell;
            for (let j = i + 1; j < row.length; j++) {
                const valStr = row[j]?.toString().replace(/,/g, '').trim();
                const val = parseFloat(valStr);
                if (!isNaN(val) && val > 0) {
                    qty = val;
                    break;
                }
            }
            break;
        }
    }

    if (isin && qty !== null) {
        febHoldings[isin] = qty;
    }
}

console.log(JSON.stringify(febHoldings, null, 2));
