"""Independent checks for Nekologia stage 64. Python 3, openpyxl, scipy.
python check_dental_64.py path/to/pone.0213195.s001.xlsx
S1 File: https://doi.org/10.1371/journal.pone.0213195.s001
Use the publisher's XLSX unchanged. No patient-level data distributed.
"""
from pathlib import Path
from hashlib import sha256
from statistics import mean, stdev
from math import sqrt
import sys
import openpyxl
from scipy.stats import t

def welch(diff, a, b, n=12):
    # Independent group approximation. Group SDs, n in each group.
    av, bv = a*a/n, b*b/n
    df = (av+bv)**2/(av**2+bv**2)*(n-1)
    margin = t.ppf(.975, df)*sqrt(av+bv)
    print(f'diff {diff:.4f}, SE {sqrt(av+bv):.4f}, df {df:.3f}, approximate 95% CI [{diff-margin:.4f}, {diff+margin:.4f}]')

# Ingham et al., Table 2: year-specific buccal GI. No pooling across years.
for m,s,m0,s0 in [(.93,.25,1.01,.22),(.89,.18,1.00,.22)]:
    welch(m-m0,s,s0)
path=Path(sys.argv[1])
if sha256(path.read_bytes()).hexdigest()!='506b0563cec5e55640ef138ed93ac58de3099c3a29794c21925d8ac0ec50bb83':
    raise ValueError('Check S1 file version before using these cell ranges')
w=openpyxl.load_workbook(path,data_only=True)
food=w['Food intake']
pain=w['Pain score']
assert food['C26'].value=='Dry' and food['D26'].value==pain['C26'].value=='Day 0'
assert 'C26:C49' in str(food.merged_cells)
# Use only one pre-treatment meal per cat. No later treatments or food types pooled.
def bycat(ws):
    rows=list(ws.iter_rows(min_row=26,max_row=49,values_only=True))
    assert len(set(row[0] for row in rows))==24
    return {row[0]:row[1:] for row in rows}
F,P=bycat(food),bycat(pain)
assert set(F)==set(P)
assert all(F[k][0]==P[k][0] and F[k][3]==P[k][2]=='6 pm' for k in F)
assert all(0<=v[4]<=v[5]<=100 for v in F.values())
groups=[[k for k,v in F.items() if v[0]==g] for g in ['Minimal','Severe']]
assert [len(g) for g in groups]==[12,12]
for i in [4,5]:
    x,y=([F[k][i] for k in g] for g in groups)
    for u in [x,y]:
        print('meal mean, sample SD, SE, full portions',*(round(v,4) for v in (mean(u),stdev(u),stdev(u)/sqrt(len(u)))),u.count(100))
    welch(mean(y)-mean(x),stdev(y),stdev(x))
    # Robustness check: remove any one cat from either group.
    diffs=[mean([F[k][i] for k in groups[1] if k!=j])-mean([F[k][i] for k in groups[0] if k!=j]) for j in F]
    print('leave-one-out difference range',min(diffs),max(diffs))
for group in groups:
    print('zero CMPS-F at that time',sum(P[k][3]==0 for k in group))
    print('full portion by 2h and zero CMPS-F',sum(F[k][5]==100 and P[k][3]==0 for k in group))
# Distinct population: Palmeira et al. categories for all 53 included cats.
assert 22+11+11+9==53
print('reported difficulty proportion (%)',100*23/53)

