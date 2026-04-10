import openpyxl, json

wb = openpyxl.load_workbook('c:/Users/SESA756708/OneDrive - Schneider Electric/SATHIYA/1_INVESTMENT/6_PPFAS/TSX_Run/0_PPFAS_Holdings/PPFCF_PPFAS_Monthly_Portfolio_Report_March_31_2026.xlsx', data_only=True)
ws = wb.active
march = {}
for row in ws.iter_rows(min_row=7, max_row=39, values_only=True):
    name, isin, industry, qty = row[1], row[2], row[3], row[4]
    if isin and qty:
        march[isin] = {'name': name, 'qty': qty}

# Feb 2026 from the app
feb = {
    'INE040A01034': 116915576, 'INE752E01010': 311113864, 'INE522F01014': 161423761,
    'INE090A01021': 49325234, 'INE154A01025': 215593958, 'INE237A01028': 123107960,
    'INE118A01012': 6026828, 'INE101A01026': 13974725, 'INE238A01034': 33244875,
    'INE585B01010': 2861040, 'INE397D01024': 21167034, 'INE860A01027': 27771661,
    'INE467B01029': 10378056, 'INE009A01021': 20693682, 'INE089A01031': 13769904,
    'INE010B01027': 18853686, 'INE059A01026': 12881359, 'INE022Q01020': 80755676,
    'INE768C01028': 22075063, 'INE787D01026': 2906065, 'INE126A01031': 7394472,
    'INE410P01011': 1995914, 'INE017A01032': 2205298, 'INE736A01011': 2264603,
    'INE725G01011': 287393, 'INE925R01014': 5086596, 'INE288A01013': 80565,
    'INE121J01017': 710855, 'INE536H01010': 464063, 'INE317F01035': 151687,
    'INE277A01016': 47293
}

kotak_map = {'INE237A01036': 'INE237A01028'}

print("=== MARCH 2026 DOMESTIC HOLDINGS ===")
for isin, data in march.items():
    mapped = kotak_map.get(isin, isin)
    print(f"  {mapped}: {data['qty']:>15,}  {data['name']}")

print("\n=== CHANGES (Feb 2026 -> Mar 2026) ===")
all_isins = set(list(feb.keys()) + [kotak_map.get(k, k) for k in march.keys()])
for isin in sorted(all_isins):
    mar_isin = isin
    if isin not in march and isin == 'INE237A01028' and 'INE237A01036' in march:
        mar_isin = 'INE237A01036'
    feb_qty = feb.get(isin, 0)
    mar_qty = march.get(mar_isin, {}).get('qty', 0) if mar_isin in march else march.get(isin, {}).get('qty', 0)
    diff = mar_qty - feb_qty
    if diff != 0:
        name = march.get(mar_isin, march.get(isin, {})).get('name', 'REMOVED')
        action = 'BOUGHT' if diff > 0 else 'SOLD'
        print(f"  {action:6s} {isin}: {feb_qty:>15,} -> {mar_qty:>15,}  ({diff:+,})  {name}")

print("\n=== NEW IN MARCH (not in Feb) ===")
for isin, data in march.items():
    mapped = kotak_map.get(isin, isin)
    if mapped not in feb:
        print(f"  NEW: {mapped} ({isin}): {data['qty']:>15,}  {data['name']}")

print("\n=== REMOVED FROM MARCH (in Feb, not in Mar) ===")
march_mapped = set(kotak_map.get(k, k) for k in march.keys())
for isin in sorted(feb.keys()):
    if isin not in march_mapped:
        print(f"  GONE: {isin}: {feb[isin]:>15,}")
