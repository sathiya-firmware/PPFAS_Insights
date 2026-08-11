import openpyxl, json

base = 'c:/Users/SESA756708/OneDrive - Schneider Electric/SATHIYA/1_INVESTMENT/6_PPFAS/TSX_Run/0_PPFAS_Holdings/'

# Parse April 2026
wb = openpyxl.load_workbook(base + 'PPFCF_PPFAS_Monthly_Portfolio_Report_April_30_2026.xlsx', data_only=True)
ws = wb.active
april = {}
for row in ws.iter_rows(min_row=7, values_only=True):
    name, isin, industry, qty = row[1], row[2], row[3], row[4]
    if isin and qty and isinstance(isin, str) and isin.startswith('IN'):
        april[isin] = {'name': name, 'qty': qty}
    if name == 'Sub Total':
        break

# Parse May 2026
wb = openpyxl.load_workbook(base + 'PPFCF_PPFAS_Monthly_Portfolio_Report_May_31_2026.xlsx', data_only=True)
ws = wb.active
may = {}
for row in ws.iter_rows(min_row=7, values_only=True):
    name, isin, industry, qty = row[1], row[2], row[3], row[4]
    if isin and qty and isinstance(isin, str) and isin.startswith('IN'):
        may[isin] = {'name': name, 'qty': qty}
    if name == 'Sub Total':
        break

kotak_map = {'INE237A01036': 'INE237A01028'}

print("=" * 80)
print("PPFAS FLEXI CAP - APRIL 2026 vs MAY 2026 COMPARISON")
print("=" * 80)

print(f"\nApril holdings: {len(april)} stocks")
print(f"May holdings:   {len(may)} stocks")

print("\n=== MAY 2026 DOMESTIC HOLDINGS ===")
for isin, data in may.items():
    mapped = kotak_map.get(isin, isin)
    print(f"  {mapped}: {data['qty']:>15,}  {data['name']}")

print("\n=== CHANGES (April 2026 -> May 2026) ===")
all_isins = set(list(april.keys()) + list(may.keys()))
changes = []
for isin in sorted(all_isins):
    apr_qty = april.get(isin, {}).get('qty', 0)
    may_qty = may.get(isin, {}).get('qty', 0)
    diff = may_qty - apr_qty
    if diff != 0:
        name = may.get(isin, april.get(isin, {})).get('name', 'UNKNOWN')
        mapped = kotak_map.get(isin, isin)
        action = 'BOUGHT' if diff > 0 else 'SOLD'
        changes.append((action, mapped, isin, apr_qty, may_qty, diff, name))

for action, mapped, isin, apr_qty, may_qty, diff, name in sorted(changes, key=lambda x: abs(x[5]), reverse=True):
    print(f"  {action:6s} {mapped}: {apr_qty:>15,} -> {may_qty:>15,}  ({diff:+,})  {name}")

print("\n=== NEW IN MAY (not in April) ===")
for isin, data in may.items():
    if isin not in april:
        mapped = kotak_map.get(isin, isin)
        print(f"  NEW: {mapped} ({isin}): {data['qty']:>15,}  {data['name']}")

print("\n=== REMOVED FROM MAY (in April, not in May) ===")
for isin in sorted(april.keys()):
    if isin not in may:
        mapped = kotak_map.get(isin, isin)
        print(f"  GONE: {mapped} ({isin}): {april[isin]['qty']:>15,}  {april[isin]['name']}")

# Output for app update (portfolio-prices.json format)
print("\n=== MAY 2026 DATA FOR APP (portfolio-prices.json) ===")
print("Copy the quantities below into the app:")
print("{")
for isin, data in may.items():
    mapped = kotak_map.get(isin, isin)
    print(f'  "{mapped}": {data["qty"]},')
print("}")
