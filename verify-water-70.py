"""Nekologia stage 70. Run with Python 3 and openpyxl on the published S1 workbook.
Source https://doi.org/10.1371/journal.pone.0315949.s001
Pass the downloaded file as the only argument. No network calls or file changes.
"""
import hashlib
import math
import sys
from collections import defaultdict
from io import BytesIO
from pathlib import Path
from statistics import mean
from openpyxl import load_workbook

raw = Path(sys.argv[1]).read_bytes()
if hashlib.sha256(raw).hexdigest() != '2eaff24c37fdac536ad5798ae097080fd833075b880a8e52b5719b5ff0819f00':
    raise ValueError("S1 version changed. Check the sheet and headers before reanalysis.")
sheet = load_workbook(BytesIO(raw), data_only=True).worksheets[0]
assert list(sheet.values)[1][4:8] == ('Water from food','Drinking water','Metabolic water','Total water intake')
groups = defaultdict(list)
for row in list(sheet.values)[2:]:
    food, drink, metabolic, total = row[4:8]
    assert all(math.isfinite(v) and v >= 0 for v in (food,drink,metabolic,total))
    groups[row[:2]].append([drink, food+drink, total, total-food-drink-metabolic])
assert len(groups)==4 and all(len(rows)==9 for rows in groups.values())
print("mL/kg/day. Columns: drinking, food + drinking, S1 total including metabolism, residual")
def averages(rows):
    return [mean(col) for col in zip(*rows)]
def rounded(values):
    return [round(v,2) for v in values]
for key,rows in groups.items():
    print(key, len(rows), rounded(averages(rows)))
    assert max(abs(r[3]) for r in rows)<0.006
for diet,expected in [('Dry food',[22.41,22.98,28.00]),('Wet food',[1.87,50.81,55.51])]:
    rows=[r for k,group in groups.items() if k[1]==diet for r in group]
    assert len(rows)==18 and rounded(averages(rows)[:3])==expected
    print(diet, len(rows), rounded(averages(rows)))
# Remove each possible row in turn, without changing the descriptive primary estimates.
for nutrient in ['High starch','Hig protein']:  # spelling in the source
    wet=groups[nutrient,'Wet food']
    dry=groups[nutrient,'Dry food']
    diffs=[]
    for i in range(18):
        w=averages([v for j,v in enumerate(wet) if j!=i])
        d=averages([v for j,v in enumerate(dry,9) if j!=i])
        diffs.append([a-b for a,b in zip(w,d)][:3])
    assert all(a<0 and b>0 and c>0 for a,b,c in diffs)
    print(nutrient,"leave-one-out, wet minus dry, min/max", [rounded((min(col),max(col))) for col in zip(*diffs)])
hs=groups['High starch','Wet food']
sensitivity=averages(sorted(hs,key=lambda r:r[2])[:-1])
assert rounded(sensitivity[:3])==[1.02,44.46,49.43]
print("High starch wet, excluding highest S1 total as a scenario only", rounded(sensitivity))

