import pandas as pd
import json

file_path = "c:/Users/SESA756708/OneDrive - Schneider Electric/SATHIYA/1_INVESTMENT/6_PPFAS/TSX_Run/0_PPFAS_Holdings/PPFCF_PPFAS_Monthly_Portfolio_Report_February_28_2026.xls"

try:
    df = pd.read_excel(file_path, header=None)
    holdings = {}
    
    for _, row in df.iterrows():
        # Iterate over cells in the row to find ISIN
        row_list = row.tolist()
        isin_idx = -1
        
        for i, cell in enumerate(row_list):
            if isinstance(cell, str) and cell.startswith('IN') and len(cell) == 12 and cell[2:].isalnum():
                isin_idx = i
                break
                
        if isin_idx != -1:
            isin = row_list[isin_idx]
            # Look for the first positive number after ISIN as the quantity
            for i in range(isin_idx + 1, len(row_list)):
                val = row_list[i]
                if pd.notna(val):
                    if isinstance(val, (int, float)) and val > 0:
                        holdings[isin] = float(val)
                        break
                    elif isinstance(val, str):
                        try:
                            num = float(val.replace(',', '').strip())
                            if num > 0:
                                holdings[isin] = num
                                break
                        except ValueError:
                            pass
                            
    print(json.dumps(holdings, indent=2))
except Exception as e:
    print(f"Error: {e}")
